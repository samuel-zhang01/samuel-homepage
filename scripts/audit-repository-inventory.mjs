import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { existsSync, lstatSync, readFileSync } from "node:fs";
import path from "node:path";
import ts from "typescript";

// Read-only evidence for cleanup decisions. Runtime reachability is not proof
// that authoring sources, regression fixtures or historical receipts are junk.
const root = process.cwd();
const gitFiles = (...args) => execFileSync("git", ["ls-files", ...args, "-z"], {
  encoding: "utf8", maxBuffer: 64 * 1024 * 1024,
}).split("\0").filter((filename) => filename && existsSync(filename) && lstatSync(filename).isFile());
const tracked = gitFiles("--cached");
const untracked = gitFiles("--others", "--exclude-standard");
const ignored = gitFiles("--others", "--ignored", "--exclude-standard");
const managed = [...new Set([...tracked, ...untracked])].sort();
function totals(files) {
  const groups = {};
  for (const filename of files) {
    const group = filename.includes("/") ? filename.split("/")[0] : "root";
    const metadata = lstatSync(filename);
    const current = groups[group] ??= { files: 0, bytes: 0, symlinks: 0 };
    current.files += 1;
    current.bytes += metadata.isFile() ? metadata.size : 0;
    current.symlinks += Number(metadata.isSymbolicLink());
  }
  return groups;
}

const config = ts.readConfigFile("tsconfig.json", ts.sys.readFile);
if (config.error) throw new Error(ts.flattenDiagnosticMessageText(config.error.messageText, "\n"));
const parsed = ts.parseJsonConfigFileContent(config.config, ts.sys, root);
const sources = managed.filter((filename) => filename.startsWith("src/") && /\.(?:tsx?|css|json|csv|svg|png)$/.test(filename));
const edges = new Map();
const unresolved = [];
for (const filename of sources) {
  const references = new Set();
  edges.set(filename, references);
  function add(specifier) {
    const resolved = ts.resolveModuleName(specifier, path.resolve(filename), parsed.options, ts.sys).resolvedModule;
    let target = resolved?.resolvedFileName;
    if (!target && (specifier.startsWith(".") || specifier.startsWith("@/"))) {
      const absolute = specifier.startsWith("@/") ? path.resolve("src", specifier.slice(2)) : path.resolve(path.dirname(filename), specifier);
      if (existsSync(absolute)) target = absolute;
    }
    if (target) {
      const relative = path.relative(root, target).split(path.sep).join("/");
      if (relative.startsWith("src/")) references.add(relative);
    } else if (specifier.startsWith(".") || specifier.startsWith("@/")) unresolved.push({ filename, specifier });
  }
  const source = readFileSync(filename, "utf8");
  if (filename.endsWith(".css")) {
    for (const [, specifier] of source.matchAll(/@import\s+["']([^"']+)["']/g)) add(specifier);
  } else if (/\.tsx?$/.test(filename)) {
    const tree = ts.createSourceFile(filename, source, ts.ScriptTarget.Latest, true, filename.endsWith("tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
    function visit(node) {
      if ((ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) && node.moduleSpecifier && ts.isStringLiteral(node.moduleSpecifier)) add(node.moduleSpecifier.text);
      if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword && ts.isStringLiteral(node.arguments[0])) add(node.arguments[0].text);
      if (ts.isNewExpression(node) && ts.isIdentifier(node.expression) && node.expression.text === "URL" && node.arguments?.[0] && ts.isStringLiteral(node.arguments[0]) && node.arguments[0].text.startsWith(".")) add(node.arguments[0].text);
      ts.forEachChild(node, visit);
    }
    visit(tree);
  }
}
const entries = sources.filter((filename) =>
  (filename.startsWith("src/app/") && /(?:^|\/)(?:page|layout|template|loading|error|global-error|not-found|route|manifest|robots|sitemap)\.[jt]sx?$/.test(filename)) ||
  filename === "src/middleware.ts" || filename.endsWith(".d.ts"));
function reachableFrom(roots) {
  const reached = new Set();
  function walk(filename) {
    if (reached.has(filename)) return;
    reached.add(filename);
    for (const target of edges.get(filename) ?? []) walk(target);
  }
  roots.forEach(walk);
  return reached;
}
const reached = reachableFrom(entries);
const nonRuntime = sources.filter((filename) => !reached.has(filename));
const checkOnlyTranslationReceipts = managed.filter((filename) => filename.startsWith("scripts/fixtures/project-copy-audits/") && filename.endsWith(".audit.json"));
const reviewedSourceFixtures = nonRuntime.filter((filename) => filename.startsWith("src/data/project-fixtures/"));
const texts = new Map(managed.filter((filename) => /\.(?:tsx?|mjs|py|css|json|md)$/.test(filename)).map((filename) => [filename, readFileSync(filename, "utf8")]));

// Search indexing and localisation checks also load source files directly.
// Keep this evidence separate from the application's import graph.
const scriptEntries = [];
for (const [script, text] of texts) {
  if (!/^scripts\/.*\.(?:mjs|py)$/.test(script)) continue;
  const loadsByName = text.includes('load(`src/components/projects/${name}.tsx`)');
  for (const filename of nonRuntime) {
    const component = filename.match(/^src\/components\/projects\/(\w+)\.tsx$/);
    const namedLoad = loadsByName && component && text.includes(`"${component[1]}"`);
    if (text.includes(`"${filename}"`) || namedLoad) scriptEntries.push({ script, filename });
  }
}
const scriptReached = reachableFrom(scriptEntries.map(entry => entry.filename));
const scriptOnlySources = nonRuntime.filter(filename => scriptReached.has(filename));
const unresolvedOwnership = nonRuntime.filter(filename => !reviewedSourceFixtures.includes(filename) && !scriptReached.has(filename));

const publicFiles = managed.filter((filename) => filename.startsWith("public/"));
const iconSource = ts.createSourceFile("system7Icons.ts", readFileSync("src/lib/system7Icons.ts", "utf8"), ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
const iconKinds = new Set();
function findIconPaths(node) {
  if (ts.isStringLiteral(node)) {
    const match = node.text.match(/^\/system7-icons\/([a-z][a-z0-9]*)\.png(?:\?v=[a-f0-9]{12})?$/);
    if (match) iconKinds.add(match[1]);
  }
  ts.forEachChild(node, findIconPaths);
}
findIconPaths(iconSource);
const computedIcons = [];
const assetCandidates = [];
for (const filename of publicFiles) {
  const icon = filename.match(/^public\/system7-icons\/([^/]+)\.png$/);
  if (icon && iconKinds.has(icon[1])) { computedIcons.push(filename); continue; }
  const publicPath = `/${filename.slice(7)}`;
  const basename = path.basename(filename);
  if (![...texts.values()].some((text) => text.includes(publicPath) || text.includes(basename))) assetCandidates.push(filename);
}
const digests = new Map();
for (const filename of managed) {
  if (!lstatSync(filename).isFile()) continue;
  const digest = createHash("sha256").update(readFileSync(filename)).digest("hex");
  const group = digests.get(digest) ?? [];
  group.push(filename);
  digests.set(digest, group);
}
const scriptFiles = managed.filter((filename) => filename.startsWith("scripts/"));
// The copy checker reads every .audit.json in this directory; individual
// basenames need not appear in imports. Preserve these active gate inputs.
const copyFixtureConsumer = "scripts/check-project-copy.mjs";
const computedCopyFixtures = new Set(texts.get(copyFixtureConsumer)?.includes('"scripts/fixtures/project-copy-audits"') ? checkOnlyTranslationReceipts : []);
const scriptCandidates = scriptFiles.filter((filename) => {
  if (computedCopyFixtures.has(filename)) return false;
  const basename = path.basename(filename);
  return ![...texts].some(([owner, text]) => owner !== filename && (text.includes(filename) || text.includes(basename)));
});
const report = {
  method: "Git-managed inventory; TypeScript module resolution plus static/dynamic imports, worker URLs and CSS imports; Next convention entries; script source references and dependencies; computed icon and translation-fixture consumers; literal asset/script owner candidates need human review.",
  tracked: { files: tracked.length, groups: totals(tracked) },
  untracked: { files: untracked.length, groups: totals(untracked) },
  ignored: { files: ignored.length, groups: totals(ignored) },
  reachability: {
    entries: entries.length,
    managedSources: sources.length,
    reachableManagedSources: sources.filter((filename) => reached.has(filename)).length,
    unresolvedImports: unresolved,
    checkOnlyTranslationReceipts,
    reviewedSourceFixtures,
    scriptEntries,
    scriptOnlySources,
    unresolvedOwnership,
  },
  assets: { managedPublicFiles: publicFiles.length, computedIconFiles: computedIcons.length, withoutLiteralOrComputedOwner: assetCandidates },
  scripts: { files: scriptFiles.length, directoryFixtureConsumer: { file: copyFixtureConsumer, fixtures: [...computedCopyFixtures] }, withoutLiteralOwner: scriptCandidates },
  byteIdenticalGroups: [...digests.values()].filter((group) => group.length > 1),
};
console.log(JSON.stringify(report, null, 2));
