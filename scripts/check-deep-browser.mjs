// Complete source-derived browser crawl. External Playwright; disposable contexts only.
// PLAYWRIGHT_CORE_PATH=/path/to/playwright REVIEW_ORIGIN=http://127.0.0.1:5187 node scripts/check-deep-browser.mjs
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { readFileSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
if (!process.env.PLAYWRIGHT_CORE_PATH) throw new Error("Set PLAYWRIGHT_CORE_PATH to an external Playwright installation.");
const pw = require(process.env.PLAYWRIGHT_CORE_PATH);
const engine = process.env.BROWSER_ENGINE ?? "chromium";
assert.ok(["chromium", "firefox", "webkit"].includes(engine));
const origin = process.env.REVIEW_ORIGIN ?? "http://127.0.0.1:5187";
const output = process.env.DEEP_REPORT_DIR ?? ".codex/reports/deep-audit";
const screenshots = process.env.REVIEW_SCREENSHOT_DIR ?? ".codex/reports/deep-audit/screenshots";
await mkdir(output, { recursive: true }); await mkdir(screenshots, { recursive: true });
const modules = new Map();
function load(file) {
  const filename = resolve(root, file);
  if (modules.has(filename)) return modules.get(filename);
  const { outputText } = ts.transpileModule(readFileSync(filename, "utf8"), { fileName: filename, compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } });
  const loadedModule = { exports: {} }; modules.set(filename, loadedModule.exports);
  new Function("module", "exports", "require", outputText)(loadedModule, loadedModule.exports, name => {
    if (!name.startsWith(".") && !name.startsWith("@/")) return require(name);
    const target = name.startsWith("@/") ? resolve(root, "src", name.slice(2)) : resolve(dirname(filename), name);
    return load(existsSync(`${target}.ts`) ? `${target}.ts` : `${target}.tsx`);
  });
  return loadedModule.exports;
}
function objectFromSource(file, name) {
  const source = ts.createSourceFile(file, readFileSync(resolve(root, file), "utf8"), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  let object;
  const visit = node => { if (ts.isVariableDeclaration(node) && node.name.getText(source) === name) object = node.initializer; ts.forEachChild(node, visit); };
  visit(source); assert.ok(object && ts.isObjectLiteralExpression(object), `${file}:${name} is an inspectable object inventory`);
  return Object.fromEntries(object.properties.map(property => [property.name.text ?? property.name.getText(source), ts.isStringLiteral(property.initializer) ? property.initializer.text : property.initializer.getText(source)]));
}
function arrayIdsFromSource(file, name) {
  const source = ts.createSourceFile(file, readFileSync(resolve(root, file), "utf8"), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  let array;
  const visit = node => { if (ts.isVariableDeclaration(node) && node.name.getText(source) === name) array = node.initializer; ts.forEachChild(node, visit); };
  visit(source); if (ts.isAsExpression(array)) array = array.expression;
  assert.ok(ts.isArrayLiteralExpression(array), `${file}:${name} is an inspectable array inventory`);
  return array.elements.map(element => { const property = element.properties.find(property => property.name.getText(source) === "id"); assert.ok(ts.isStringLiteral(property.initializer)); return property.initializer.text; });
}
const { projects, hasEmbeddedProjectDemo } = load("src/data/projects.ts");
const { localeOptions, localeCvAssets, translateText } = load("src/lib/i18n.ts");
const { getProjectText } = load("src/lib/projectNarrative.ts");
const { getProjectStory } = load("src/components/projects/projectStories.ts");
const { projectText } = load("src/lib/projectCopy.ts");
const { coverdWorkflowCopy } = load("src/components/projects/copy/coverdWorkflowCopy.ts");
const { italianCopy } = load("src/components/projects/copy/italianCopy.ts");
const { regionSpoofCopy } = load("src/components/projects/copy/regionSpoofCopy.ts");
const sections = { "": "about", projects: "projects", ...objectFromSource("src/app/[locale]/[section]/page.tsx", "sections") };
const demoRegistry = objectFromSource("src/components/projects/ProjectDemoRouter.tsx", "demoComponents");
const gameIds = arrayIdsFromSource("src/components/SystemSevenDesktop.tsx", "ARCADE_GAMES");
const systemProjects = [...new Map(projects.filter(project => project.systemApp).map(project => [project.systemApp, project])).values()];
assert.deepEqual([...new Set(projects.filter(hasEmbeddedProjectDemo).map(p => p.demo))].sort(), Object.keys(demoRegistry).sort(), "Only embedded projects register browser components");
const localeFilter = process.env.DEEP_LOCALES?.split(",");
const selectedLocales = localeOptions.filter(item => !localeFilter || localeFilter.includes(item.slug));
assert.ok(selectedLocales.length > 0);
const widths = process.env.DEEP_WIDTHS?.split(",").map(Number) ?? [1440, 320];
assert.ok(widths.length > 0 && widths.every(width => [1440, 320].includes(width)));
const slugFilter = process.env.DEEP_SLUGS?.split(",");
const selectedProjects = projects.filter(project => !slugFilter || slugFilter.includes(project.slug));
if (slugFilter) assert.equal(selectedProjects.length, new Set(slugFilter).size, "Every requested project exists");
const groupFilter = process.env.DEEP_GROUP ? new RegExp(process.env.DEEP_GROUP) : undefined;
const jobs = [];
for (const option of selectedLocales) for (const width of widths) {
  for (const project of selectedProjects) jobs.push({ group: "documents", project, option, width, route: `/${option.slug}/projects?project=${project.slug}` });
  for (const [section, appId] of Object.entries(sections)) jobs.push({ group: "sections", option, width, appId, section, route: `/${option.slug}/${section}` });
  for (const project of selectedProjects.filter(project => project.demo || project.websiteUrl)) jobs.push({ group: "demos", project, option, width, route: `/${option.slug}/projects?project=${project.slug}` });
  for (const project of selectedProjects) for (const artifact of project.artifacts?.filter(artifact => artifact.kind === "PDF") ?? []) jobs.push({ group: "pdfs", project, artifact, option, width, route: `/${option.slug}/projects?project=${project.slug}` });
  for (const gameId of gameIds) jobs.push({ group: "games", gameId, option, width, appId: "games", route: `/${option.slug}/games` });
  for (const project of systemProjects.filter(project => !slugFilter || slugFilter.includes(project.slug))) {
    const nativeSection = project.websiteUrl ? Object.entries(sections).find(([, appId]) => appId === project.systemApp)?.[0] : undefined;
    if (project.websiteUrl) assert.ok(nativeSection, `${project.slug}: an independent native section needs its declared route`);
    jobs.push({ group: "systemApps", project, option, width, appId: project.systemApp, nativeSection, route: nativeSection ? `/${option.slug}/${nativeSection}` : `/${option.slug}/projects?project=${project.slug}` });
  }
  jobs.push({ group: "nojs", option, width, route: `/${option.slug}/` });
  for (const javaScriptEnabled of [false, true]) jobs.push({ group: "missing", option, width, javaScriptEnabled, route: `/${option.slug}/audit-missing-item` });
}
for (const width of widths) for (const javaScriptEnabled of [false, true]) jobs.push({ group: "missing", option: localeOptions[0], width, javaScriptEnabled, route: "/audit-missing-item" });
for (const width of widths) for (const javaScriptEnabled of [false, true]) {
  jobs.push({ group: "missing", option: localeOptions[0], width, javaScriptEnabled, route: "/xx-xz/projects" });
  const option = localeOptions.find(option => option.slug === "zh-tw");
  jobs.push({ group: "missing", option, width, javaScriptEnabled, route: "/zh-tw/a/b/c" });
  for (const key of ["constructor", "__proto__", "toString"]) {
    jobs.push({ group: "missing", option: localeOptions[0], width, javaScriptEnabled, route: `/${key}` });
    jobs.push({ group: "missing", option, width, javaScriptEnabled, route: `/zh-tw/${key}` });
  }
  jobs.push({ group: "missing", option: localeOptions[0], width, javaScriptEnabled, route: "/audit-missing-item?lang=constructor" });
}
for (const width of widths) for (const pattern of ["classic", "blue", "paper"]) {
  const option = selectedLocales.find(option => option.slug === (width === 320 ? "zh-tw" : "en-gb")) ?? selectedLocales[0];
  jobs.push({ group: "themes", option, width, pattern, appId: "settings", route: `/${option.slug}/settings` });
}
const selectedJobs = jobs.filter(job => !groupFilter || groupFilter.test(job.group));
assert.ok(selectedJobs.length > 0, "Selected matrix is nonempty");
const report = { engine, browserVersion: null, playwrightVersion: require(resolve(process.env.PLAYWRIGHT_CORE_PATH, "package.json")).version, origin, started: new Date().toISOString(), inventory: { projectCount: projects.length, demoCount: Object.keys(demoRegistry).length, pdfCount: projects.flatMap(project => project.artifacts?.filter(artifact => artifact.kind === "PDF") ?? []).length, gameIds, systemApps: systemProjects.map(project => ({ appId: project.systemApp, slug: project.slug })), sections, locales: selectedLocales.map(option => option.slug), widths }, planned: Object.fromEntries(["documents", "sections", "demos", "pdfs", "games", "systemApps", "nojs", "missing", "themes"].map(group => [group, selectedJobs.filter(job => job.group === group).length])), visits: [] };
const browser = await pw[engine].launch({ headless: true, ...(engine === "chromium" ? { executablePath: process.env.BROWSER_EXECUTABLE_PATH, args: ["--no-sandbox"], ignoreDefaultArgs: ["--hide-scrollbars"] } : {}) });
report.browserVersion = browser.version();
console.log(`Deep crawl ${engine} ${report.browserVersion}: ${selectedJobs.length} source-derived journeys; ${JSON.stringify(report.planned)}`);
const app = (p, id) => p.locator(`[data-app-id="${id}"]`);
async function sampleScreenshot(p, job, visit, name) {
  if (job.width !== 320 || job.option.slug !== "zh-tw") return;
  const file = `${engine}-${name}-zh-tw-320.png`;
  await p.screenshot({ path: `${screenshots}/${file}` }); visit.screenshot = file;
}
const labels = {
  "en-gb": { guide: "Got it", launch: "Open interactive demo", notes: "What I built", nojs: "JavaScript is turned off.", back: "Back to project" },
  "en-us": { guide: "Got it", launch: "Open interactive demo", notes: "What I built", nojs: "JavaScript is turned off.", back: "Back to project" },
  "zh-cn": { guide: "知道了", launch: "打开交互演示", notes: "我做了什么", nojs: "JavaScript 已关闭。", back: "返回项目" },
  "zh-tw": { guide: "知道了", launch: "開啟互動示範", notes: "我做了什麼", nojs: "JavaScript 已關閉。", back: "返回專案" },
};
async function ready(p, job) {
  await p.waitForFunction(() => document.documentElement.dataset.reduceEffects !== undefined);
  if (job.width === 320) await p.getByRole("button", { name: /^(Got it|知道了|明白了|了解了)$/ }).click();
  await p.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  assert.equal(await p.locator("html").getAttribute("lang"), job.option.locale);
}
async function geometry(p, id) {
  const result = await p.evaluate(appId => {
    const pane = document.querySelector(`[data-app-id="${appId}"] .mac-window__content`);
    const doc = document.documentElement;
    const overflow = { document: doc.scrollWidth - doc.clientWidth, pane: pane ? pane.scrollWidth - pane.clientWidth : null };
    const offenders = pane && overflow.pane > 1 ? [...pane.querySelectorAll("*")].filter(element => {
      const rect = element.getBoundingClientRect(); const box = pane.getBoundingClientRect();
      return rect.width > 0 && (rect.right > box.right + 2 || rect.left < box.left - 2);
    }).slice(0, 12).map(element => ({ tag: element.tagName, class: element.className?.baseVal ?? element.className, text: element.textContent?.trim().slice(0, 100) })) : [];
    return { overflow, offenders };
  }, id);
  assert.ok(result.overflow.document <= 1 && result.overflow.pane <= 1, `Horizontal overflow: ${JSON.stringify(result)}`);
  return result.overflow;
}
async function inspectImages(p, container) {
  const sources = [];
  for (const image of await container.locator("img").all()) {
    if (!await image.isVisible()) continue;
    await image.scrollIntoViewIfNeeded();
    // Responsive/lazy image selection can still be in progress after scrolling.
    // Require the selected resource to finish and have real dimensions before
    // calling decode(); a broken image still times out and fails this check.
    await p.waitForFunction(image => image.complete && image.naturalWidth > 0 && image.naturalHeight > 0, await image.elementHandle());
    const decoded = await image.evaluate(async image => { await image.decode(); return { source: image.getAttribute("src"), width: image.naturalWidth, height: image.naturalHeight, alt: image.getAttribute("alt"), hidden: image.getAttribute("aria-hidden") }; });
    assert.ok(decoded.width > 0 && decoded.height > 0, `Decoded image dimensions: ${decoded.source}`);
    assert.ok(decoded.alt !== null, `Image has alternative text or explicit empty decorative alternative: ${decoded.source}`);
    sources.push(decoded.source);
  }
  return sources;
}
async function inspectLinks(container, project) {
  const links = await container.locator("a[href]").evaluateAll(nodes => nodes.map(node => ({ href: node.getAttribute("href"), absolute: node.href, target: node.target, rel: node.rel, label: (node.getAttribute("aria-label") ?? node.textContent).trim() })));
  for (const link of links) {
    assert.ok(link.label.length > 0, `Link has a name: ${link.href}`);
    assert.ok(!/^javascript:|^data:/i.test(link.href), `Executable link: ${link.href}`);
    if (/^https?:/i.test(link.href)) assert.ok(link.href.startsWith("https:"), `External source uses HTTPS: ${link.href}`);
    if (link.target === "_blank") assert.ok(link.rel.includes("noopener") || link.rel.includes("noreferrer"), `New-tab source separates opener: ${link.href}`);
  }
  if (project?.sourceUrl && project.access !== "proprietary") assert.ok(links.some(link => link.href === project.sourceUrl), "Document preserves its exact catalogue source URL");
  if (project?.websiteUrl) assert.ok(links.some(link => link.href === project.websiteUrl), "Document preserves its exact catalogue website URL");
  return links.map(link => link.href);
}
async function documentChecks(p, job, visit) {
  const window = app(p, "project"); await window.waitFor();
  const document = window.locator('[data-embedded="false"]'); await document.waitFor();
  assert.equal(await document.getAttribute("lang"), job.option.locale);
  await document.getByRole("heading", { level: 1, name: getProjectText(job.option.locale, job.project.title), exact: true }).waitFor();
  const summary = getProjectText(job.option.locale, job.project.summary);
  assert.equal(await document.getByText(summary, { exact: true }).isVisible(), true);
  for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
    assert.equal(await p.locator(selector).count(), 1, `One ${selector} after the desktop mounts`);
    assert.equal(await p.locator(`head ${selector}`).getAttribute("content"), summary);
  }
  const productBrief = ["ultra-convert", "videomate", "coverd-yasa"].includes(job.project.slug);
  const notes = document.getByRole("region", { name: labels[job.option.slug].notes, exact: true });
  if (productBrief) {
    const features = document.locator('section').filter({ has: p.getByRole("heading", { name: job.option.locale.startsWith("en") ? "Core features" : "核心功能", exact: true }) });
    await features.waitFor();
    for (const highlight of job.project.highlights) assert.equal(await features.getByText(getProjectText(job.option.locale, highlight), { exact: true }).isVisible(), true, "Every declared product feature is visible");
  } else if (getProjectStory(job.project) || job.project.highlights.length) {
    await notes.waitFor(); assert.equal(await notes.locator("details, summary").count(), 0);
    for (const block of await notes.locator("p, dd, ol, ul").all()) assert.equal(await block.isVisible(), true, "Project explanation is visible without disclosure");
  }
  const story = getProjectStory(job.project);
  if (story) {
    const method = document.getByRole("region", { name: job.option.locale.startsWith("en") ? "How it works" : job.option.locale === "zh-CN" ? "工作流程" : "運作流程", exact: true });
    assert.equal(await method.getByText(getProjectText(job.option.locale, story.pipeline), { exact: true }).isVisible(), true, "Project method is visible in the article");
  }
  if (job.project.privacyNote && !(job.project.websiteUrl && job.project.demo)) assert.equal(await document.getByText(getProjectText(job.option.locale, job.project.privacyNote), { exact: true }).isVisible(), true);
  visit.links = await inspectLinks(document, job.project);
  visit.images = await inspectImages(p, document);
  visit.geometry = await geometry(p, "project");
  if (job.project.demo === "mri-trust") await sampleScreenshot(p, job, visit, "mri-document");
  visit.checks.push("translated title/summary/privacy", "visible explanation bodies", "exact catalogue links", "image decode/alternatives", "document and pane width");
}
async function exerciseParliamo(p, demo, locale) {
  const t = (text, values) => projectText(locale, italianCopy, text, values);
  const button = text => demo.getByRole("button", { name: t(text), exact: true });
  const budget = demo.getByRole("radio", { name: t("{minutes} minutes", { minutes: 5 }), exact: true });
  await budget.focus(); await p.keyboard.press("Space");
  assert.ok(await budget.isChecked());
  assert.ok((await demo.locator('[aria-live="polite"]').innerText()).includes(t("{minutes} min", { minutes: 4 })), "Two reviews fit a five-minute day; a mission waits");
  const studyDay = demo.getByLabel(t("Study on this day"), { exact: true });
  await studyDay.focus(); await p.keyboard.press("Space");
  await demo.getByText(t("Rest day: both reviews wait for your next study day. No penalty."), { exact: true }).waitFor();
  await p.keyboard.press("Space");
  await keyboardActivate(p, button("Try without the example"));
  const check = index => demo.getByRole("button", { name: t("Check answer"), exact: true }).nth(index);
  assert.ok(await check(0).isDisabled(), "Empty answers cannot be scored");
  await demo.locator("#daily-answer-0").fill("sono"); await keyboardActivate(p, check(0));
  await demo.getByText(t("Try chiamo: mi chiamo gives your name."), { exact: true }).waitFor();
  await demo.locator("#daily-answer-0").fill(" CHIAMO! "); await keyboardActivate(p, check(0));
  await demo.locator("#daily-answer-1").fill("ti"); await keyboardActivate(p, check(1));
  await keyboardActivate(p, button("Use it yourself"));
  assert.ok(await button("Complete mission").isDisabled(), "Recall alone does not complete a mission");
  await demo.locator("#daily-output").fill("Ciao, mi chiamo Ada. Sono studentessa. Come ti chiami?");
  for (const text of ["I gave a name using mi chiamo.", "I used a consistent formal or informal question."]) {
    await demo.getByLabel(t(text), { exact: true }).focus(); await p.keyboard.press("Space");
  }
  await keyboardActivate(p, button("Complete mission"));
  assert.ok(await button("Mission completed").isDisabled(), "Completion cannot be credited twice");
  await demo.getByText(t("First attempts: {correct} / 2", { correct: 1 }), { exact: true }).waitFor();
  await keyboardActivate(p, button("Go to the next review day"));
  await demo.locator("#daily-review").fill("ti"); await keyboardActivate(p, button("Check review"));
  await demo.getByText(t("The answer is si. A missed review returns the next day."), { exact: true }).waitFor();
  await keyboardActivate(p, button("Go to the next review day"));
  await demo.locator("#daily-review").fill("si"); await keyboardActivate(p, button("Check review"));
  await demo.getByText(t("Simulated day {day}. Next review: day {due}.", { day: 3, due: 6 }), { exact: true }).waitFor();

  const recipe = demo.locator("[data-academy-recipe]");
  const choose = async text => {
    const radio = demo.getByRole("radio", { name: t(text), exact: true });
    await radio.focus(); await p.keyboard.press("Space"); assert.ok(await radio.isChecked());
  };
  const longBudget = async minutes => {
    const radio = demo.getByRole("radio", { name: t("{minutes} minutes", { minutes }), exact: true });
    await radio.focus(); await p.keyboard.press("Space"); assert.ok(await radio.isChecked());
  };
  await choose("Intensive A1 preparation");
  await recipe.getByText(t("{count} grammar unit waits for another session.", { count: 1 }), { exact: true }).waitFor();
  await longBudget(45);
  assert.equal(await recipe.locator("li").count(), 3, "Intensive 45 minutes contains one guided block and two workshops");
  assert.ok((await recipe.locator("li").first().innerText()).includes(t("{minutes} min", { minutes: 15 })));
  await longBudget(60);
  assert.ok((await recipe.locator("li").first().innerText()).includes(t("{minutes} min", { minutes: 30 })));
  await choose("Supported A1");
  assert.equal(await recipe.locator("li").count(), 4, "Supported 60 minutes includes tense and companion blocks");
  await recipe.getByText(t("Tense check"), { exact: true }).waitFor();
  await recipe.getByText(t("Page companion"), { exact: true }).waitFor();
  await choose("Grammar repair");
  assert.ok((await recipe.innerText()).includes(t("Definite articles")), "Repair programme uses its actual first-day article unit");

  const grammarInput = demo.locator("#academy-grammar-answer");
  assert.ok(await button("Check grammar").isDisabled(), "Empty grammar inputs are not scored");
  await keyboardActivate(p, button("Show a grammar hint"));
  await demo.locator("#academy-grammar-hint").waitFor();
  await grammarInput.fill("abbiamo"); await keyboardActivate(p, button("Check grammar"));
  await demo.getByText(t("Correct with support. Your first attempt stays unchanged."), { exact: true }).waitFor();
  await keyboardActivate(p, button("Recall on a later simulated day"));
  assert.equal(await grammarInput.inputValue(), "", "Later grammar recall starts blank");
  assert.equal(await demo.locator("#academy-grammar-hint").count(), 0, "Later recall hides the old hint");
  await demo.getByText(t("Grammar sample · simulated day {day}", { day: 2 }), { exact: true }).waitFor();
  await grammarInput.fill("hanno"); await keyboardActivate(p, button("Check grammar"));
  await demo.getByText(t("Use abbiamo: noi takes this form of avere; lavorato stays unchanged. A correction will be recorded as supported."), { exact: true }).waitFor();
  await grammarInput.fill("abbiamo"); await keyboardActivate(p, button("Check grammar"));
  await demo.getByText(t("Correct with support. Your first attempt stays unchanged."), { exact: true }).waitFor();
  await keyboardActivate(p, button("Recall on a later simulated day"));
  await grammarInput.fill("abbiamo"); await keyboardActivate(p, button("Check grammar"));
  await demo.getByText(t("Correct independently on this attempt."), { exact: true }).waitFor();
  const ledger = demo.locator("#academy-grammar-title").locator("..").locator("dl");
  assert.equal(await ledger.locator("dd").first().innerText(), t("Correct with support"), "Independent recall never rewrites the first supported answer");
  await keyboardActivate(p, button("Recall on a later simulated day"));
  await demo.getByText(t("Grammar sample · simulated day {day}", { day: 6 }), { exact: true }).waitFor();
  await keyboardActivate(p, button("Restart grammar sample"));
  assert.equal(await grammarInput.inputValue(), "");
  assert.equal(await ledger.locator("dd").first().innerText(), t("Not yet tried"));

  await keyboardActivate(p, button("Reset demo"));
  await button("Try without the example").waitFor();
  assert.equal(await demo.locator("#daily-output").count(), 0);
  assert.ok(await demo.getByRole("radio", { name: t("Supported A1"), exact: true }).isChecked());
  assert.ok(await demo.getByRole("radio", { name: t("{minutes} minutes", { minutes: 30 }), exact: true }).isChecked());
  return { kind: "parliamo-daily-and-academy-journey", displayedContentChanged: true, firstCorrect: 1, total: 2, reviewDay: 3, nextDue: 6, programmeRecipes: true, hintedFirstAnswerPreserved: true, laterIndependentRecall: true, reset: true };
}
async function exerciseRegionSpoof(p, demo, locale) {
  const t = source => projectText(locale, regionSpoofCopy, source);
  const table = demo.getByRole("table", { name: t("Choose the checks to include") });
  const answers = table.locator("tbody td");
  const prediction = table.locator("tfoot tr:first-child td");
  const toggle = async name => {
    await table.getByRole("checkbox", { name: t(name), exact: true }).focus();
    await p.keyboard.press("Space");
  };
  const fixed = ["4", "4", "2", "4", "2", "4"];
  await table.waitFor();
  assert.deepEqual(await answers.allTextContents(), fixed);
  assert.deepEqual(await prediction.allTextContents(), [t("Pass"), t("Pass")]);
  await toggle("Foundation Models");
  assert.deepEqual(await prediction.allTextContents(), [t("Fail"), t("Pass")]);
  await keyboardActivate(p, demo.getByRole("button", { name: t("Use all three"), exact: true }));
  assert.equal(await table.locator("input:checked").count(), 3);
  await keyboardActivate(p, demo.getByRole("button", { name: t("Reset"), exact: true }));
  await toggle("GREYMATTER");
  assert.deepEqual(await prediction.allTextContents(), ["—", "—"]);
  assert.deepEqual(await answers.allTextContents(), fixed, "An empty selection leaves both recorded runs intact");
  return { kind: "recorded-eligibility-comparison", displayedContentChanged: true, reset: true };
}
async function exerciseState(p, demo, job) {
  if (job.project.demo === "regionspoof-uk") return exerciseRegionSpoof(p, demo, job.option.locale);
  if (job.project.demo === "italian-learning") return exerciseParliamo(p, demo, job.option.locale);
  const before = await demo.innerText();
  const candidates = [
    [demo.locator('button[role="tab"][aria-selected="false"]:not(:disabled)'), "aria-selected", "true"],
    [demo.locator('nav:has(button[aria-current="page"]) button:not([aria-current="page"]):not(:disabled)'), "aria-current", "page"],
    [demo.locator('button[aria-pressed="false"]:not(:disabled)'), "aria-pressed", "true"],
  ];
  for (const [choices, attribute, value] of candidates) {
    for (const choice of await choices.all()) {
      if (!await choice.isVisible()) continue;
      const index = await choice.evaluate(button => [...button.closest('[class*="ProjectActivity_demo"]').querySelectorAll("button")].indexOf(button));
      const label = (await choice.innerText()).trim(); await choice.scrollIntoViewIfNeeded(); await choice.focus(); await p.keyboard.press("Enter");
      // The copy boundary can replace a button node while updating a view.
      // Inspect the current rendered button instead of retaining a detached node.
      await p.waitForFunction(({ index, attribute, value }) => document.querySelector('[data-app-id="projectActivity"] [class*="ProjectActivity_demo"]')?.querySelectorAll("button")[index]?.getAttribute(attribute) === value, { index, attribute, value });
      const after = await demo.innerText();
      assert.notEqual(after, before, `Demo action changes displayed content: ${label}`);
      return { kind: attribute, label, displayedContentChanged: true };
    }
  }
  for (const range of await demo.locator('input[type="range"]:not(:disabled)').all()) {
    if (!await range.isVisible()) continue;
    const value = await range.inputValue(); const min = await range.getAttribute("min");
    await range.scrollIntoViewIfNeeded(); await range.focus(); await p.keyboard.press(value === min ? "ArrowRight" : "ArrowLeft");
    assert.notEqual(await range.inputValue(), value, "Keyboard range value changed");
    assert.notEqual(await demo.innerText(), before, "Keyboard range updates displayed result");
    return { kind: "range", label: await range.getAttribute("aria-label") ?? "associated range label", displayedContentChanged: true };
  }
  throw new Error("No supported meaningful state action discovered; requires an explicit fixture, not a blanket pass");
}
async function demoChecks(p, job, visit) {
  if (job.project.websiteUrl) return liveWebsiteChecks(p, job, visit);
  const document = app(p, "project");
  const launch = document.getByRole("button", { name: labels[job.option.slug].launch, exact: false }).first();
  await launch.waitFor(); await launch.scrollIntoViewIfNeeded(); await launch.focus(); await p.keyboard.press("Enter");
  const activity = app(p, "projectActivity"); const demo = activity.locator('[class*="ProjectActivity_demo"] > *').first();
  await demo.waitFor(); assert.equal(await activity.locator('[data-kind="demo"]').getAttribute("lang"), job.option.locale);
  for (const boundary of await demo.locator("[data-locale]").all()) assert.equal(await boundary.getAttribute("data-locale"), job.option.locale);
  assert.equal(new URL(p.url()).searchParams.get("project"), job.project.slug); assert.equal(new URL(p.url()).searchParams.get("view"), "demo");
  assert.equal(await activity.locator('[data-kind="demo"]').count(), 1);
  const toolbar = activity.locator('[class*="ProjectActivity_toolbar"]'); const pane = activity.locator(".mac-window__content");
  const position = await toolbar.boundingBox(); const bounds = await pane.boundingBox();
  assert.ok(position.y >= bounds.y - 1 && position.y + position.height <= bounds.y + bounds.height + 1, "Demo launch jumps to reachable activity navigation");
  assert.ok((await demo.getByRole("heading").first().innerText()).trim().length > 0, "Demo exposes a semantic title");
  visit.initialGeometry = await geometry(p, "projectActivity");
  visit.state = await exerciseState(p, demo, job);
  visit.images = await inspectImages(p, demo);
  visit.geometry = await geometry(p, "projectActivity");
  visit.links = await inspectLinks(demo);
  if (job.project.demo === "finance") await sampleScreenshot(p, job, visit, "finance-demo");
  await activity.locator(".window-close").focus(); await p.keyboard.press("Enter");
  await activity.waitFor({ state: "detached" });
  await p.waitForFunction(() => document.activeElement?.closest('[data-app-id="project"]') && document.activeElement.textContent.includes(document.documentElement.lang.startsWith("en") ? "Open interactive demo" : document.documentElement.lang === "zh-CN" ? "打开交互演示" : "開啟互動示範"));
  assert.equal(new URL(p.url()).searchParams.get("project"), job.project.slug); assert.notEqual(new URL(p.url()).searchParams.get("view"), "demo");
  assert.equal(await launch.evaluate(button => button === document.activeElement), true, "Close restores the originating keyboard launch control");
  visit.checks.push("keyboard launch and shared route", "reachable jump/navigation", "meaningful selected state plus changed content", "image/link/pane checks", "keyboard close and originating focus");
}

async function liveWebsiteChecks(p, job, visit) {
  const directDemo = job.project.slug === "ultra-convert";
  const legacyPath = `/${job.option.slug}/projects?project=${job.project.slug}&view=demo`;
  if (directDemo) {
    const response = await p.request.get(origin + legacyPath, { maxRedirects: 0 });
    assert.equal(response.status(), 307);
    assert.equal(response.headers().location, job.project.websiteUrl);
  } else {
    await p.goto(origin + legacyPath);
  }
  await p.waitForFunction(() => document.documentElement.dataset.reduceEffects !== undefined);
  const document = app(p, "project");
  await document.waitFor();
  await document.locator(".classic-module-loading").waitFor({ state: "hidden" });
  const label = job.option.locale === "zh-CN" ? "打开在线网站" : job.option.locale === "zh-TW" ? "開啟線上網站" : "Open live website";
  const launch = document.getByRole("link", { name: label, exact: false });
  await launch.waitFor();
  assert.equal(await launch.count(), 1, "One live-site launch replaces duplicate demo actions");
  assert.equal(await launch.getAttribute("href"), job.project.websiteUrl);
  assert.equal(await launch.getAttribute("target"), "_blank");
  assert.equal(await document.getByRole("button", { name: labels[job.option.slug].launch, exact: false }).count(), 0);
  assert.equal(await document.getByRole("button", { name: /Try the playground|打开体验区|開啟體驗區/ }).count(), 0);
  assert.equal(await app(p, "projectActivity").count(), 0, "Legacy demo links do not open a reduced copy");
  assert.ok((await launch.getAttribute("class")).includes("is-primary"));
  const treatment = await launch.evaluate(element => {
    const style = getComputedStyle(element);
    return { background: style.backgroundColor, text: style.color, height: element.getBoundingClientRect().height };
  });
  assert.equal(treatment.background, "rgb(0, 0, 0)", "The real website keeps the distinctive black launch button");
  assert.equal(treatment.text, "rgb(255, 255, 255)");
  assert.ok(treatment.height >= 52, "The primary launch keeps its large touch target");
  visit.geometry = await geometry(p, "project");
  // Verify keyboard/new-tab navigation without making CI depend on another host.
  const destination = new URL(job.project.websiteUrl).href;
  await p.context().route(destination, route => route.fulfill({ contentType: "text/html", body: "<title>External navigation fixture</title>" }));
  await launch.focus();
  const opened = p.waitForEvent("popup");
  await p.keyboard.press("Enter");
  const popup = await opened;
  await popup.waitForLoadState("domcontentloaded");
  assert.equal(popup.url(), destination);
  await popup.close();
  assert.equal(await launch.evaluate(element => element === document.activeElement), true);
  visit.checks.push("one primary live-site link", "no duplicate demo or playground", directDemo ? "legacy demo redirects to website" : "legacy demo route opens overview", "keyboard opens exact destination in a new tab");
  await sampleScreenshot(p, job, visit, `live-site-${job.project.slug}`);
}
async function sectionChecks(p, job, visit) {
  const window = app(p, job.appId); await window.waitFor();
  // Visible loading copy is not sufficient evidence of a loaded core app.
  await window.locator(".classic-module-loading, .sidequest-app-loading, .productivity-app-loading").waitFor({ state: "detached" });
  assert.equal(await window.locator(".mac-window__content").isVisible(), true);
  assert.ok((await window.innerText()).trim().length > 0);
  if (job.appId === "documents") {
    await window.locator('.pdf-reader[data-status="ready"]').waitFor();
    assert.equal(await window.locator('a[data-native-navigation]').getAttribute("href"), localeCvAssets[job.option.locale].src);
    assert.ok(await window.locator("canvas").first().evaluate(canvas => canvas.width > 1 && canvas.height > 1), "Regional CV actually renders");
    visit.checks.push("exact regional CV source and rendered canvas");
  }
  const close = window.locator(".window-close"); assert.equal(await close.getAttribute("aria-label") !== null, true);
  await close.focus(); assert.equal(await close.evaluate(button => button === document.activeElement), true);
  const outline = await close.evaluate(button => { const style = getComputedStyle(button); return { outline: style.outlineStyle, boxShadow: style.boxShadow, border: style.borderStyle }; });
  assert.ok(outline.outline !== "none" || outline.boxShadow !== "none", "Focused close exposes a visible outline or shadow");
  visit.keyboardFocus = outline; visit.links = await inspectLinks(window);
  visit.images = await inspectImages(p, window.locator(".mac-window__content")); visit.geometry = await geometry(p, job.appId);
  if (job.section === "resume") assert.equal(new URL(p.url()).pathname, `/${job.option.slug}/documents`);
  visit.checks.push("correct active app and language", "named keyboard-focusable close", "images and named safe links", "bounded document/pane");
}
async function pdfChecks(p, job, visit) {
  const document = app(p, "project");
  // Root preferences hydration can finish before the lazy project document.
  // An empty evaluateAll() result is not evidence that an artifact is missing.
  await document.locator('[data-embedded="false"]').waitFor();
  const buttons = document.locator("button");
  const label = getProjectText(job.option.locale, job.artifact.label);
  // Story controls can mount above the reading list while scrolling. Keep
  // resolving the named PDF instead of reusing a position in the button list.
  const launch = buttons.filter({ hasText: label }).or(buttons.and(document.getByTitle(label, { exact: true })));
  await launch.scrollIntoViewIfNeeded(); await launch.focus(); await p.keyboard.press("Enter");
  const activity = app(p, "projectActivity"); await activity.waitFor();
  const reader = activity.locator(".pdf-reader"); await reader.waitFor();
  await p.waitForFunction(() => [...document.querySelectorAll('[data-app-id="projectActivity"] .pdf-reader canvas')].some(canvas => canvas.width > 1 && canvas.height > 1));
  assert.equal(new URL(p.url()).searchParams.get("project"), job.project.slug);
  assert.equal(new URL(p.url()).searchParams.get("view"), "pdf");
  assert.equal(new URL(p.url()).searchParams.get("artifact"), job.artifact.href);
  assert.equal(await reader.locator('a[data-native-navigation]').getAttribute("href"), job.artifact.href);
  assert.ok((await reader.locator('canvas[aria-label]').first().getAttribute("aria-label")).length > 0, "Rendered PDF canvas identifies its document and page");
  visit.initialGeometry = await geometry(p, "projectActivity");
  const zoom = reader.getByRole("button", { name: translateText(job.option.locale, "Zoom in"), exact: true });
  await zoom.focus(); await p.keyboard.press("Enter");
  await p.waitForFunction(() => document.querySelector('[data-app-id="projectActivity"] .pdf-reader')?.getAttribute("data-zoomed") === "true");
  const stage = reader.locator(".pdf-reader__stage"); await stage.focus();
  assert.equal(await stage.evaluate(node => node === document.activeElement), true);
  assert.ok((await stage.getAttribute("aria-description")).length > 0, "Zoomed reader explains keyboard panning");
  await reader.locator(".pdf-reader__fit").focus(); await p.keyboard.press("Enter");
  await p.waitForFunction(() => !document.querySelector('[data-app-id="projectActivity"] .pdf-reader')?.hasAttribute("data-zoomed"));
  visit.geometry = await geometry(p, "projectActivity"); visit.links = await inspectLinks(activity);
  if (job.project.slug === "growmat") await sampleScreenshot(p, job, visit, "growmat-pdf");
  await activity.locator(".window-close").focus(); await p.keyboard.press("Enter"); await activity.waitFor({ state: "detached" });
  await p.waitForFunction(() => Boolean(document.activeElement?.closest('[data-app-id="project"]')));
  assert.equal(await launch.evaluate(button => button === document.activeElement), true, "PDF close restores its specific launch control");
  assert.equal(new URL(p.url()).searchParams.get("project"), job.project.slug); assert.notEqual(new URL(p.url()).searchParams.get("view"), "pdf");
  visit.checks.push("keyboard artifact launch", "rendered labelled PDF canvas", "exact artifact/source route", "keyboard zoom/fit and named pan stage", "bounded reader pane", "specific keyboard close focus");
}
async function noJsChecks(p, job, visit) {
  const main = p.locator(".no-js-notice"); await main.waitFor();
  assert.equal(await p.locator("html").getAttribute("lang"), job.option.locale);
  await main.getByText(labels[job.option.slug].nojs, { exact: false }).waitFor();
  assert.equal(await main.locator(`a[href="${localeCvAssets[job.option.locale].src}"]`).count(), 1);
  assert.equal(await main.locator('a[href^="mailto:"]').count(), 1);
  assert.equal(await main.locator('nav a[lang]').count(), localeOptions.length);
  const cv = main.locator(`a[href="${localeCvAssets[job.option.locale].src}"]`); await cv.focus(); assert.equal(await cv.evaluate(link => link === document.activeElement), true);
  assert.equal(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true);
  visit.links = await inspectLinks(main); visit.checks.push("localized no-JS notice", "exact regional CV and email", "four-language navigation", "keyboard focus and width");
  await sampleScreenshot(p, job, visit, "nojs-essentials");
}
async function keyboardActivate(p, locator) {
  await locator.scrollIntoViewIfNeeded(); await locator.focus(); await p.keyboard.press("Enter");
  await p.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
}
async function gameChecks(p, job, visit) {
  const window = app(p, "games"); await window.waitFor();
  const select = window.locator(`[data-game-id="${job.gameId}"]`); await keyboardActivate(p, select);
  await p.waitForFunction(id => document.querySelector(".games-app")?.getAttribute("data-game") === id, job.gameId);
  assert.equal(await select.getAttribute("aria-pressed"), "true");
  const stage = window.locator(".game-stage"); await stage.getByRole("heading").first().waitFor();
  const t = text => translateText(job.option.locale, text);
  if (job.gameId === "minefield") {
    const flag = stage.locator(".mine-toolbar button").first(); await keyboardActivate(p, flag);
    assert.equal(await flag.getAttribute("aria-pressed"), "true");
    await keyboardActivate(p, stage.locator(".minefield button").first());
    assert.equal(await stage.locator(".minefield button").first().innerText(), "F");
    await keyboardActivate(p, stage.locator(".mine-toolbar button").last());
    assert.equal(await stage.locator(".minefield button").first().innerText(), "");
    assert.equal(await flag.getAttribute("aria-pressed"), "false");
    visit.state = "keyboard flag cell and reset";
  } else if (job.gameId === "puzzle") {
    const before = await stage.locator(".puzzle-board").innerText();
    await keyboardActivate(p, stage.locator(".puzzle-board button:not(:disabled)").first());
    assert.notEqual(await stage.locator(".puzzle-board").innerText(), before);
    assert.match(await stage.locator(".puzzle-counter").innerText(), /^1/);
    await keyboardActivate(p, stage.locator(".puzzle-actions button"));
    assert.match(await stage.locator(".puzzle-counter").innerText(), /^0/);
    visit.state = "legal keyboard tile move and shuffle reset";
  } else if (job.gameId === "samword") {
    await stage.locator(".samword-form input").fill("AAAAAA"); await p.keyboard.press("Enter");
    const row = stage.locator('.samword-row[role="img"]'); await row.waitFor();
    assert.ok((await row.getAttribute("aria-label")).length > 0);
    assert.equal(await row.locator("span").allTextContents().then(text => text.join("")), "AAAAAA");
    await keyboardActivate(p, stage.locator(".samword-file-actions button").last());
    assert.equal(await stage.locator('.samword-row[role="img"]').count(), 0);
    visit.state = "keyboard six-letter guess with scored semantic row and next-file reset";
  } else if (job.gameId === "memory") {
    await keyboardActivate(p, stage.locator(".memory-grid button").first());
    assert.equal(await stage.locator(".memory-grid button.is-visible").count(), 1);
    assert.notEqual(await stage.locator(".memory-grid button").first().innerText(), "?");
    visit.stateGeometry = await geometry(p, "games");
    await keyboardActivate(p, stage.locator(".memory-status button"));
    assert.equal(await stage.locator(".memory-grid button.is-visible").count(), 0);
    visit.state = "keyboard card reveal and shuffle reset";
  } else if (job.gameId === "snake" || job.gameId === "brickbreaker") {
    const game = stage.locator(job.gameId === "snake" ? ".snake-game" : ".brick-game"); await game.waitFor();
    // Give the game one short turn even if the browser worker stalls between
    // protocol calls. Then resume real time to verify that Pause freezes it.
    const play = game.getByRole("button", { name: t("Play"), exact: true });
    await play.scrollIntoViewIfNeeded(); await play.focus();
    await p.clock.pauseAt(new Date("2026-01-01T01:00:00Z"));
    await p.keyboard.press("Enter");
    const pause = game.getByRole("button", { name: t("Pause"), exact: true });
    await pause.waitFor();
    await p.clock.runFor(180);
    assert.ok(await pause.evaluate(button => button === document.activeElement), "Play keeps keyboard focus on Pause");
    await p.keyboard.press("Enter");
    await game.getByRole("button", { name: t("Resume"), exact: true }).waitFor();
    await p.clock.resume();
    const board = game.locator('[role="img"]'); const paused = await board.innerHTML();
    await p.waitForTimeout(350); assert.equal(await board.innerHTML(), paused, "Paused board remains unchanged over two Snake ticks / many Brick animation frames");
    visit.stateGeometry = await geometry(p, "games");
    await keyboardActivate(p, game.getByRole("button", { name: t("Reset"), exact: true }));
    await game.getByRole("button", { name: t("Play"), exact: true }).waitFor();
    visit.state = "keyboard play/pause, frozen board observation and ready reset";
  } else if (job.gameId === "spectrum") {
    const game = stage.locator(".hplc-peak-dock"); await game.waitFor();
    const range = game.locator('input[type="range"]').first(); const before = await range.inputValue();
    await range.scrollIntoViewIfNeeded(); await range.focus(); await p.keyboard.press("ArrowRight"); assert.notEqual(await range.inputValue(), before);
    await keyboardActivate(p, game.locator(".hplc-fit-button")); await game.locator(".hplc-result.is-revealed").waitFor();
    assert.ok((await game.locator(".hplc-result").innerText()).trim().length > 0);
    visit.stateGeometry = await geometry(p, "games"); await sampleScreenshot(p, job, visit, "peak-dock-fit");
    await keyboardActivate(p, game.locator(".hplc-reset-button")); assert.equal(await game.locator(".hplc-result.is-revealed").count(), 0);
    visit.state = "keyboard retention adjustment, fit result and reset";
  } else throw new Error(`No meaningful game fixture for ${job.gameId}`);
  visit.links = await inspectLinks(window); visit.images = await inspectImages(p, stage); visit.geometry = await geometry(p, "games");
  if (job.gameId === "spectrum") await sampleScreenshot(p, job, visit, "peak-dock");
  await keyboardActivate(p, window.locator(".window-close")); await window.waitFor({ state: "detached" });
  visit.checks.push("source-derived game and native keyboard selection", "actual bounded game action/result/reset", "pause sample for realtime games", "semantics/resources/width", "keyboard game-window close");
}
async function systemAppChecks(p, job, visit) {
  const related = job.project.access !== "public-demo";
  const document = app(p, "project"); const launchName = job.option.locale.startsWith("en") ? (related ? "Open related application" : "Open application") : job.option.locale === "zh-CN" ? (related ? "打开相关应用" : "打开应用") : (related ? "開啟相關應用程式" : "開啟應用程式");
  const launch = job.nativeSection ? null : document.getByRole("button", { name: launchName, exact: false });
  if (launch) await keyboardActivate(p, launch);
  const window = app(p, job.appId); await window.waitFor();
  const t = text => translateText(job.option.locale, text);
  if (job.appId === "notepad") {
    const editor = window.locator("textarea"); await editor.fill("Deep audit note");
    await keyboardActivate(p, window.getByRole("button", { name: t("Next page"), exact: true })); assert.equal(await editor.inputValue(), "");
    await keyboardActivate(p, window.getByRole("button", { name: t("Previous page"), exact: true })); assert.equal(await editor.inputValue(), "Deep audit note");
    visit.state = "note input and retained page navigation";
  } else if (job.appId === "sketch") {
    const canvas = window.locator("canvas"); await canvas.scrollIntoViewIfNeeded(); const before = await canvas.evaluate(canvas => canvas.toDataURL()); const box = await canvas.boundingBox();
    await p.mouse.move(box.x + box.width / 2, box.y + box.height / 2); await p.mouse.down(); await p.mouse.move(box.x + box.width / 2 + 16, box.y + box.height / 2 + 16, { steps: 4 }); await p.mouse.up();
    await window.getByRole("button", { name: t("Undo"), exact: true }).waitFor();
    assert.notEqual(await canvas.evaluate(canvas => canvas.toDataURL()), before, "Pointer stroke changes actual canvas pixels");
    await keyboardActivate(p, window.getByRole("button", { name: t("Undo"), exact: true })); assert.equal(await canvas.evaluate(canvas => canvas.toDataURL()), before);
    visit.state = "pointer stroke and keyboard undo restore canvas pixels";
  } else if (job.appId === "tasks") {
    await window.locator("#quick-task").fill("Deep audit task"); await p.keyboard.press("Enter");
    const checkbox = window.getByRole("checkbox", { name: `${t("Complete")} Deep audit task`, exact: true }); await checkbox.waitFor(); await checkbox.focus(); await p.keyboard.press("Space");
    assert.equal(await window.getByRole("checkbox", { name: `${t("Reopen")} Deep audit task`, exact: true }).isChecked(), true); await keyboardActivate(p, window.getByRole("button", { name: `${t("Delete task")}: Deep audit task`, exact: true }));
    assert.equal(await window.getByText("Deep audit task", { exact: true }).count(), 0); visit.state = "keyboard task add/complete/delete";
  } else if (job.appId === "focus") {
    const preset = window.getByRole("button", { name: t("5 min break"), exact: true }); await keyboardActivate(p, preset); assert.equal(await preset.getAttribute("aria-pressed"), "true");
    await keyboardActivate(p, window.getByRole("button", { name: t("Start"), exact: true })); await window.getByRole("button", { name: t("Pause"), exact: true }).waitFor();
    await keyboardActivate(p, window.getByRole("button", { name: t("Pause"), exact: true })); await window.getByRole("button", { name: t("Start"), exact: true }).waitFor();
    await keyboardActivate(p, window.getByRole("button", { name: t("Reset"), exact: true })); assert.match(await window.getByRole("progressbar").innerText(), /05:00/); visit.state = "keyboard preset/start/pause/reset to five minutes";
  } else if (job.appId === "calendar") {
    const month = window.locator('[class*="monthPanel"] h3'); const before = await month.innerText();
    await keyboardActivate(p, window.getByRole("button", { name: t("Next month"), exact: true })); assert.notEqual(await month.innerText(), before);
    await window.locator("textarea").fill("Deep audit reminder"); assert.equal(await window.locator("textarea").inputValue(), "Deep audit reminder"); visit.state = "keyboard month change and selected-date note input";
  } else if (job.appId === "calculator") {
    const keyboard = window.getByLabel(t("Desk Calculator keyboard area"), { exact: true });
    const display = window.locator('[class*="calculatorDisplay"] strong');
    const enter = async keys => {
      await keyboard.focus();
      for (const key of keys) await p.keyboard.press(key === "=" ? "Enter" : key);
    };
    const button = name => keyboardActivate(p, window.getByRole("button", { name: t(name), exact: true }));
    await enter("2+3="); assert.equal(await display.innerText(), "5");
    await p.keyboard.press("Escape"); assert.equal(await display.innerText(), "0");
    await enter("100/3="); assert.equal(await display.innerText(), "33.3333333333");
    await enter("*3="); assert.equal(await display.innerText(), "100", "Reusing a result retains its unrounded operand");
    assert.equal(await window.locator('[class*="paperTape"] li strong').first().innerText(), "100");
    await p.screenshot({ path: `${screenshots}/${engine}-calculator-precision-${job.option.slug}-${job.width}.png` });
    await p.keyboard.press("Escape"); await enter("100/3*3="); assert.equal(await display.innerText(), "100");
    await p.keyboard.press("Escape"); await enter("100/3="); await button("Toggle sign"); await enter("*3=");
    assert.equal(await display.innerText(), "-100", "Sign changes preserve the unrounded result");
    await p.keyboard.press("Escape"); await enter("100/3=%.*300=");
    assert.equal(await display.innerText(), "100", "Percent and a redundant decimal key preserve precision");
    for (const [control, expected] of [["Add to memory", "100"], ["Subtract from memory", "-100"]]) {
      await button("Memory clear"); await p.keyboard.press("Escape"); await enter("100/3=");
      await button(control); await button("Clear calculator"); await button("Memory recall");
      await enter("9*3="); // The twelfth-digit bound rejects 9 without rounding the stored value.
      assert.equal(await display.innerText(), expected, `${control} and recall preserve full precision`);
    }
    await button("Memory clear"); await p.keyboard.press("Escape"); await enter("123456789012*1000=/1000=");
    assert.equal(await display.innerText(), "123456789012", "Scientific display formatting cannot change the operand");
    await enter("7*3="); assert.equal(await display.innerText(), "21", "New entry replaces the previous full-precision result");
    await p.keyboard.press("Escape"); await enter("1/0="); assert.equal(await display.innerText(), t("Error"));
    await enter(".7*10="); assert.equal(await display.innerText(), "7", "Decimal entry recovers from an error");
    await p.keyboard.press("Escape"); assert.equal(await display.innerText(), "0");
    visit.state = "keyboard arithmetic/clear, unrounded result chaining, sign/percent, memory add/subtract/recall, scientific display and new/error entry";
  } else if (job.appId === "converter") {
    await window.getByRole("textbox", { name: t("Value to convert"), exact: true }).fill("12");
    const output = window.locator('[class*="converterOutput"] strong'); const expected = new Intl.NumberFormat(job.option.locale, { maximumSignificantDigits: 10 }).format(12 / .3048);
    assert.equal(await output.innerText(), expected); await keyboardActivate(p, window.getByRole("button", { name: t("Swap units"), exact: true }));
    assert.equal(await output.innerText(), new Intl.NumberFormat(job.option.locale, { maximumSignificantDigits: 10 }).format(12)); visit.state = "metres-to-feet numeric result and keyboard swap back to twelve metres";
  } else if (job.appId === "palette") {
    await window.getByRole("textbox", { name: t("Hex colour"), exact: true }).fill("#FFFFFF"); await p.keyboard.press("Enter");
    await p.waitForFunction(() => document.querySelector('[data-app-id="palette"] input[type="color"]')?.value === "#ffffff");
    assert.equal(await window.locator('input[type="color"]').inputValue(), "#ffffff"); assert.equal(await window.locator('[class*="colourValues"] dd').first().innerText(), "255, 255, 255");
    await window.getByText(t("Use black text"), { exact: true }).waitFor(); visit.state = "keyboard white hex input yields RGB255 and black text recommendation";
  } else if (job.appId === "orbitals") {
    const canvas = window.locator("canvas"); await canvas.waitFor(); const before = await canvas.getAttribute("aria-label");
    await keyboardActivate(p, window.getByRole("button", { name: "H · 1s", exact: true }));
    await p.waitForFunction(() => document.querySelector('[data-app-id="orbitals"] canvas')?.getAttribute("aria-label")?.includes("n=1, l=0, m=0"));
    assert.notEqual(await canvas.getAttribute("aria-label"), before); assert.ok(await canvas.evaluate(canvas => canvas.width > 0 && canvas.height > 0)); visit.state = "keyboard hydrogen1s preset updates actual named orbital canvas";
  } else if (job.appId === "lab") {
    const before = await window.locator(".service-card").count(); await keyboardActivate(p, window.locator('.lab-filters button[aria-pressed="false"]').first());
    assert.ok(await window.locator(".service-card").count() > 0 && await window.locator(".service-card").count() < before); visit.state = "keyboard category filter changes actual service-card inventory";
  } else if (job.appId === "experience") {
    const disclosure = window.locator(".career-projects-more").first(); await keyboardActivate(p, disclosure.locator("summary")); assert.equal(await disclosure.getAttribute("open") !== null, true);
    for (const link of await disclosure.locator("a").all()) assert.equal(await link.isVisible(), true); visit.state = "keyboard career disclosure exposes additional project links";
  } else if (job.appId === "coverd") {
    const copy = text => projectText(job.option.locale, coverdWorkflowCopy, text);
    const application = window.locator("#coverd-example-cv");
    const statement = "I built a Python API and maintained its tests. I deployed a recruitment dashboard.";
    await application.fill(statement);
    const step = window.getByRole("button", { name: copy("Step one stage"), exact: true });
    await keyboardActivate(p, step);
    const dimensions = window.getByRole("group", { name: copy("Specialist review"), exact: true });
    await dimensions.waitFor(); assert.equal(await dimensions.getByRole("button").count(), 6);
    assert.deepEqual(await dimensions.locator("strong").allTextContents(), ["Skills", "Experience", "Domain knowledge", "Trajectory", "Communication", "Working preferences"].map(copy));
    assert.equal(await window.locator("blockquote").innerText(), "I built a Python API and maintained its tests.");
    await keyboardActivate(p, step); await keyboardActivate(p, step);
    assert.equal(await step.isDisabled(), true);
    await keyboardActivate(p, dimensions.getByRole("button").last());
    const followUp = "A clear written brief and time to investigate help me work effectively.";
    await window.locator("#coverd-example-answer").fill(followUp);
    await keyboardActivate(p, window.getByRole("button", { name: copy("Add to this review"), exact: true }));
    assert.equal(await window.locator("blockquote").innerText(), followUp);
    const downloaded = p.waitForEvent("download");
    await keyboardActivate(p, window.getByRole("button", { name: copy("Download example review"), exact: true }));
    const download = await downloaded; assert.equal(download.suggestedFilename(), "coverd-example-review.json");
    const stream = await download.createReadStream(); const chunks = []; for await (const chunk of stream) chunks.push(chunk);
    const review = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    assert.equal(review.example, true); assert.equal(review.application, statement); assert.equal(review.findings.length, 6);
    assert.deepEqual(review.findings[5], { dimension: "Working preferences", statement: followUp, question: null });
    assert.equal(await window.locator('a[href$="?project=coverd-ai"]').count(), 1);
    await keyboardActivate(p, window.getByRole("button", { name: copy("Reset example"), exact: true }));
    assert.equal(await dimensions.count(), 0); assert.ok((await application.inputValue()).includes("Python API"));
    visit.state = "keyboard six-dimension review, quoted application text, stage progression, follow-up persistence, exact JSON download and reset; no provider calls";
  } else throw new Error(`No meaningful application fixture for ${job.appId}`);
  visit.links = await inspectLinks(window); visit.images = await inspectImages(p, window.locator(".mac-window__content")); visit.geometry = await geometry(p, job.appId);
  if (job.appId === "orbitals") await sampleScreenshot(p, job, visit, "orbital-tool");
  await keyboardActivate(p, window.locator(".window-close")); await window.waitFor({ state: "detached" });
  if (launch) {
    await p.waitForFunction(() => Boolean(document.activeElement?.closest('[data-app-id="project"]')));
    assert.equal(await launch.evaluate(button => button === document.activeElement), true, "Application close restores its originating document launch control");
    assert.equal(new URL(p.url()).searchParams.get("project"), job.project.slug);
    visit.checks.push("actual catalog application keyboard launch", "keyboard close and originating document focus/route");
  } else {
    assert.notEqual(new URL(p.url()).pathname, `/${job.option.slug}/${job.nativeSection}`, "Closing an independently opened section leaves its route");
    visit.checks.push("declared independent native section", "keyboard close leaves the section route");
  }
  visit.checks.push("application-specific result/state or explicit informational-content fixture", "resource/semantic/width checks");
}
async function missingChecks(p, job, visit) {
  const main = p.getByRole("main"); await main.waitFor();
  assert.equal(await p.locator("html").getAttribute("lang"), job.option.locale);
  assert.ok((await main.innerText()).includes("404"), "404 recovery is actual visible HTML rather than serialized Flight data");
  assert.ok((await main.getByRole("heading", { level: 1 }).first().innerText()).trim().length > 0);
  const projects = main.locator('a[href$="/projects"]');
  assert.equal(await projects.count(), 1); assert.ok(await main.locator("a[href]").count() >= 2, "Projects and restart recovery are reachable");
  await projects.focus(); assert.equal(await projects.evaluate(link => link === document.activeElement), true);
  const target = new URL(await projects.getAttribute("href"), origin);
  if (job.option.locale !== "en-GB") assert.equal(target.pathname, `/${job.option.slug}/projects`);
  assert.equal(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true);
  visit.links = await inspectLinks(main);
  if (!job.javaScriptEnabled && job.route === "/zh-tw/audit-missing-item") await sampleScreenshot(p, job, visit, "nojs-404-recovery");
  await p.keyboard.press("Enter"); await p.waitForURL(target.href);
  if (job.javaScriptEnabled) await app(p, "projects").waitFor();
  else await p.locator(".no-js-notice").waitFor();
  visit.recoveredTo = new URL(p.url()).pathname;
  visit.checks.push("visible localized 404 HTML", "projects/restart recovery", "keyboard recovery reaches actual projects or no-JS essentials", "bounded width");
}
let next = 0; let failedScreenshots = 0;
async function worker() {
  while (next < selectedJobs.length) {
    const job = selectedJobs[next++];
    const visit = { group: job.group, slug: job.project?.slug, demoId: job.project?.demo, artifact: job.artifact?.href, gameId: job.gameId, appId: job.appId, section: job.section, locale: job.option.slug, width: job.width, pattern: job.pattern, javaScriptEnabled: job.javaScriptEnabled ?? job.group !== "nojs", route: job.route, result: "PASS", checks: [], pageErrors: [], assetFailures: [], requestFailures: [] };
    const context = await browser.newContext({ viewport: { width: job.width, height: job.width === 320 ? 568 : 1000 }, javaScriptEnabled: visit.javaScriptEnabled });
    if (job.group !== "nojs") await context.addInitScript(() => sessionStorage.setItem("samuel-system7-boot", "seen"));
    const p = await context.newPage(); p.setDefaultTimeout(25000);
    if (job.gameId === "snake" || job.gameId === "brickbreaker") {
      await p.clock.install({ time: new Date("2026-01-01T00:00:00Z") });
    }
    p.on("pageerror", error => visit.pageErrors.push(error.message));
    p.on("response", response => { if (response.url().startsWith(origin) && response.status() >= 400 && response.request().resourceType() !== "document") visit.assetFailures.push({ url: response.url(), status: response.status() }); });
    p.on("requestfailed", request => {
      const error = request.failure()?.errorText;
      // Firefox/Chromium may report a script preload as CSP-blocked when the
      // context explicitly disables JavaScript. This is the requested no-JS
      // state, not an application resource failure. Retain it as evidence.
      if (!visit.javaScriptEnabled && request.resourceType() === "script" && error === "csp") {
        (visit.disabledScriptRequests ??= []).push(request.url());
      } else if (!/ABORT|CANCEL|NS_BINDING_ABORTED/i.test(error ?? "")) visit.requestFailures.push({ url: request.url(), error });
    });
    try {
      const response = await p.goto(`${origin}${job.route}`, { timeout: 60000 }); assert.equal(response.status(), job.group === "missing" ? 404 : 200);
      if (job.group !== "nojs" && job.group !== "missing") await ready(p, job);
      if (job.group === "documents") await documentChecks(p, job, visit);
      else if (job.group === "demos") await demoChecks(p, job, visit);
      else if (job.group === "pdfs") await pdfChecks(p, job, visit);
      else if (job.group === "games") await gameChecks(p, job, visit);
      else if (job.group === "systemApps") await systemAppChecks(p, job, visit);
      else if (job.group === "sections") await sectionChecks(p, job, visit);
      else if (job.group === "nojs") await noJsChecks(p, job, visit);
      else if (job.group === "missing") await missingChecks(p, job, visit);
      else if (job.group === "themes") {
        const radio = app(p, "settings").locator(`input[name="desktop-pattern"][value="${job.pattern}"]`); await radio.focus(); await p.keyboard.press("Space");
        await p.locator(`.system-desktop.desktop-pattern--${job.pattern}`).waitFor(); assert.equal(await radio.isChecked(), true);
        visit.geometry = await geometry(p, "settings"); visit.checks.push("native keyboard theme selection", "actual retained desktop pattern", "bounded settings pane");
        if (job.width === 320) await p.screenshot({ path: `${screenshots}/${engine}-theme-${job.pattern}-320.png` });
      }
      assert.deepEqual(visit.pageErrors, [], "No unhandled page errors"); assert.deepEqual(visit.assetFailures, [], "No missing/failing requested same-origin resources"); assert.deepEqual(visit.requestFailures, [], "No unexpected failed requests");
    } catch (error) {
      visit.result = "FAIL"; visit.error = error.stack;
      console.log(`FAIL ${engine} ${job.group} ${job.project?.slug ?? job.gameId ?? job.section ?? job.pattern ?? job.route} ${job.option.slug} ${job.width}: ${error.message}`);
      if (failedScreenshots++ < 12) { const file = `${engine}-failure-${job.group}-${job.project?.slug ?? job.gameId ?? job.section ?? job.pattern ?? "home"}-${job.option.slug}-${job.width}.png`; await p.screenshot({ path: `${screenshots}/${file}` }).catch(() => {}); visit.screenshot = file; }
    } finally {
      await context.close();
    }
    report.visits.push(visit);
    const completed = report.visits.length;
    if (completed % 20 === 0) console.log(`Progress ${engine}: ${completed}/${selectedJobs.length}; failures=${report.visits.filter(visit => visit.result === "FAIL").length}`);
  }
}
try {
  const concurrency = Math.max(1, Math.min(4, Number(process.env.DEEP_CONCURRENCY ?? 3)));
  await Promise.all(Array.from({ length: concurrency }, worker));
} finally {
  await browser.close(); report.finished = new Date().toISOString();
  report.summary = Object.fromEntries(Object.keys(report.planned).map(group => { const visits = report.visits.filter(visit => visit.group === group); return [group, { visited: visits.length, passed: visits.filter(visit => visit.result === "PASS").length, failed: visits.filter(visit => visit.result === "FAIL").length }]; }));
  const suffix = process.env.DEEP_REPORT_NAME ?? `${engine}-crawl`;
  await writeFile(`${output}/${suffix}.json`, JSON.stringify(report, null, 2));
  console.log(`Final ${engine}: ${JSON.stringify(report.summary)}; ${output}/${suffix}.json`);
}
if (report.visits.some(visit => visit.result !== "PASS") || report.visits.length !== selectedJobs.length) process.exitCode = 1;
