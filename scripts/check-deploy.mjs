import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, lstatSync, mkdtempSync, mkdirSync, writeFileSync, readFileSync, readdirSync, copyFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const arguments_ = process.argv.slice(2);
assert.ok(arguments_.length === 0 || (arguments_.length === 1 && arguments_[0] === "--docker-context"), "Usage: node scripts/check-deploy.mjs [--docker-context]");

if (arguments_[0] === "--docker-context") {
  // Ask Docker itself to apply .dockerignore. No base image, dependency install,
  // running container or approximation of Docker's pattern rules is involved.
  const exportRoot = mkdtempSync(join(tmpdir(), "homepage-docker-context-"));
  try {
    execFileSync("docker", ["build", "--progress=plain", "--file", "-", "--output", `type=local,dest=${exportRoot}`, "."], {
      input: "FROM scratch\nCOPY . /context/\n", stdio: ["pipe", "inherit", "inherit"], timeout: 120_000,
    });
    const context = join(exportRoot, "context");
    const requiredSources = [
      "others/Samuel-Zhang-Applied-AI-CV.tex",
      "others/localised-cv/Samuel-Zhang-Applied-AI-CV-en-US.tex",
      "others/localised-cv/Samuel-Zhang-Applied-AI-CV-zh-TW.tex",
    ];
    const requiredManifests = ["docs/SYSTEM7_ICON_PROMPTS.json"];
    const reviewedDocuments = new Set([
      "public/Samuel-Zhang-Applied-AI-CV.pdf",
      "public/Samuel-Zhang-Applied-AI-CV-en-US.pdf",
      "public/Samuel-Zhang-Applied-AI-CV-zh-CN.pdf",
      "public/Samuel-Zhang-Applied-AI-CV-zh-TW.pdf",
      "public/GROWMAT Showcase External Highest Quality.pdf",
      "public/projects/innovation/four-models.pdf",
      "public/projects/parliamo/practice-workbook.pdf",
      "public/projects/parliamo/reading-workbook.pdf",
      "public/projects/study-rl/syllabus.pdf",
      "src/data/project-fixtures/decision-ope-logs.csv",
    ]);
    for (const file of [...requiredSources, ...requiredManifests, ...reviewedDocuments]) {
      assert.ok(existsSync(join(context, file)), `Required build input is excluded by .dockerignore: ${file}`);
      assert.ok(lstatSync(join(context, file)).isFile(), `Required build input must be a regular file: ${file}`);
    }
    for (const path of [".git", ".codex", ".aws", ".ssh", "node_modules", ".next", ".next-build", "hackathon", "videomate/VideoMate", "public/_vendor", "Candidate Linkedin.txt", "CVtemplateProduct.pdf"]) {
      assert.equal(existsSync(join(context, path)), false, `Private, authoring or generated path entered the Docker context: ${path}`);
    }
    const files = [];
    function collect(directory, prefix = "") {
      for (const entry of readdirSync(directory, { withFileTypes: true })) {
        const path = prefix ? `${prefix}/${entry.name}` : entry.name;
        assert.ok(!entry.isSymbolicLink(), `Unexpected symlink in the Docker context: ${path}`);
        if (entry.isDirectory()) collect(join(directory, entry.name), path);
        else files.push(path);
      }
    }
    collect(context);
    assert.deepEqual(files.filter(path => path.startsWith("others/")).sort(), [...requiredSources].sort(), "Only the three reviewed CV sources may enter the builder from others/");
    assert.deepEqual(files.filter(path => path.startsWith("docs/")).sort(), requiredManifests, "Only the icon provenance manifest may enter the builder from docs/");
    for (const path of files) {
      assert.ok(!/(?:^|\/)(?:\.env(?:\..*)?|\.npmrc|\.yarnrc.*|\.pnpmrc)$|\.(?:pem|key|crt|p12|pfx)$/i.test(path), `Credential-shaped file entered the Docker context: ${path}`);
      if (/\.(?:pdf|docx?|xlsx?|csv|tsv|parquet|db|sqlite[^/]*|ipynb|pth|pt|ckpt|onnx|safetensors|zip|7z|tar|gz)$/i.test(path)) {
        assert.ok(reviewedDocuments.has(path), `Unreviewed document, data or archive entered the Docker context: ${path}`);
      }
    }
    console.log(`PASS Docker build context: ${requiredSources.length} reviewed CV sources, ${requiredManifests.length} icon provenance manifest and ${reviewedDocuments.size} document/data inputs present; private and unrelated source materials excluded (${files.length} files checked).`);
  } finally {
    rmSync(exportRoot, { recursive: true, force: true });
  }
  process.exit(0);
}

// Real temporary Git repositories; Docker/npm are simulated. Never touches a
// running service, installs dependencies, or contacts a remote network service.
const source = resolve("deploy.sh");
const root = mkdtempSync(join(tmpdir(), "homepage-deploy-check-"));
const git = (cwd, ...args) => execFileSync("git", args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
let checks = 0;
try {
  for (const scenario of ["success", "local", "dirty", "untracked", "ahead", "branch", "install", "build", "health", "first", "headers", "not-found", "port", "port-octal", "port-overflow", "port-zero", "lookup", "inspect", "empty-image", "public", "public-legacy", "public-redirect", "environment-override", "environment-disable", "invalid-verification", "crlf", "literal-env", "progress-override"]) {
    const dir = join(root, scenario);
    const checkout = join(dir, "checkout");
    const remote = join(dir, "origin.git");
    const bin = join(dir, "bin");
    mkdirSync(bin, { recursive: true });
    mkdirSync(checkout);
    git(dir, "init", "--bare", remote);
    git(checkout, "init", "-b", "main");
    git(checkout, "config", "user.name", "Deployment test");
    git(checkout, "config", "user.email", "test@example.invalid");
    copyFileSync(source, join(checkout, "deploy.sh"));
    writeFileSync(join(checkout, ".gitignore"), ".env\n");
    writeFileSync(join(checkout, "fixture.txt"), "initial\n");
    git(checkout, "add", ".");
    git(checkout, "commit", "-m", "Fixture");
    git(checkout, "remote", "add", "origin", remote);
    git(checkout, "push", "-u", "origin", "main");
    writeFileSync(join(checkout, ".env"), "VERIFY_PUBLIC_ORIGIN=0\n");
    if (scenario === "success") {
      const publisher = join(dir, "publisher");
      git(dir, "clone", "--branch", "main", remote, publisher);
      git(publisher, "config", "user.name", "Deployment test");
      git(publisher, "config", "user.email", "test@example.invalid");
      writeFileSync(join(publisher, "fixture.txt"), "updated\n");
      // A fetched script must be re-executed, not just read by the old shell.
      const updated = readFileSync(source, "utf8").replace("set -euo pipefail", 'set -euo pipefail\necho "UPDATED_SCRIPT"');
      writeFileSync(join(publisher, "deploy.sh"), updated);
      git(publisher, "add", ".");
      git(publisher, "commit", "-m", "Update fixture and script");
      git(publisher, "push");
    }
    if (scenario === "dirty" || scenario === "ahead") writeFileSync(join(checkout, "fixture.txt"), "local edit\n");
    if (scenario === "untracked") writeFileSync(join(checkout, "untracked.txt"), "keep me\n");
    if (scenario === "ahead") { git(checkout, "commit", "-am", "Unpublished local work"); }
    if (scenario === "branch") git(checkout, "checkout", "-b", "review");
    if (scenario === "port") writeFileSync(join(checkout, ".env"), "HOMEPAGE_PORT=invalid\n");
    if (scenario === "port-octal") writeFileSync(join(checkout, ".env"), "HOMEPAGE_PORT=08\n");
    if (scenario === "port-overflow") writeFileSync(join(checkout, ".env"), "HOMEPAGE_PORT=18446744073709551617\n");
    if (scenario === "port-zero") writeFileSync(join(checkout, ".env"), "HOMEPAGE_PORT=0\n");
    if (scenario.startsWith("public")) writeFileSync(join(checkout, ".env"), "VERIFY_PUBLIC_ORIGIN=1\n");
    if (scenario === "public-legacy") {
      const legacyHost = "me.samuelzhang.co.uk";
      writeFileSync(join(checkout, ".env"), `VERIFY_PUBLIC_ORIGIN=1\nHOMEPAGE_PUBLIC_ORIGIN=https://${legacyHost}/\n`);
    }
    if (scenario === "environment-override") writeFileSync(join(checkout, ".env"), "VERIFY_PUBLIC_ORIGIN=0\nHOMEPAGE_PORT=5174\nHOMEPAGE_PUBLIC_ORIGIN=https://wrong.example.invalid\n");
    if (scenario === "environment-disable") writeFileSync(join(checkout, ".env"), "VERIFY_PUBLIC_ORIGIN=1\n");
    if (scenario === "invalid-verification") writeFileSync(join(checkout, ".env"), "VERIFY_PUBLIC_ORIGIN=true\n");
    if (scenario === "crlf") writeFileSync(join(checkout, ".env"), "VERIFY_PUBLIC_ORIGIN=1\r\nHOMEPAGE_PORT=5174\r\n");
    if (scenario === "literal-env") writeFileSync(join(checkout, ".env"), "IGNORED=$(touch env-executed)\nHOMEPAGE_PORT=$(touch env-executed)\n");
    const shim = `#!${process.execPath}
const fs = require('node:fs');
const path = require('node:path');
const tool = path.basename(process.argv[1]);
const args = process.argv.slice(2).join(' ');
const scenario = process.env.DEPLOY_TEST_SCENARIO;
fs.appendFileSync(process.env.DEPLOY_TEST_LOG, tool + ' ' + args + '\\n');
const marker = process.env.DEPLOY_TEST_MARKER;
if (tool === 'curl') {
 const headers = 'HTTP/1.1 200 OK\\nContent-Security-Policy: default-src \\'self\\'\\nCross-Origin-Opener-Policy: same-origin\\nCross-Origin-Resource-Policy: same-origin\\nStrict-Transport-Security: max-age=31536000\\nX-Content-Type-Options: nosniff\\nX-Frame-Options: DENY';
 const url = process.argv.at(-1);
 if (args.includes('__EFFECTIVE_URL__')) {
  if (args.includes('__HTTP_CODE__')) console.log('__HTTP_CODE__:200');
  console.log('__EFFECTIVE_URL__:' + (scenario === 'public-redirect' && url.endsWith('/orbitals') ? 'https://other.example.invalid/orbitals' : url));
 } else console.log(headers + '\\n__HTTP_CODE__:200');
 process.exit(0);
}
if (tool === 'npm') process.exit(scenario === 'install' && args.startsWith('ci ') ? 1 : 0);
if (args.startsWith('compose build')) fs.appendFileSync(process.env.DEPLOY_TEST_LOG, 'BUILDKIT_PROGRESS=' + process.env.BUILDKIT_PROGRESS + '\\n');
if (args.startsWith('compose build') && scenario === 'build') process.exit(1);
if (args.startsWith('compose ps -q') && scenario === 'lookup') process.exit(1);
if (args.startsWith('inspect') && args.includes('.Image')) {
 if (scenario === 'inspect') process.exit(1);
 if (scenario === 'empty-image') process.exit(0);
}
if (args.startsWith('compose up')) fs.writeFileSync(marker, 'started');
if (args.startsWith('compose ps -q')) console.log(fs.existsSync(marker) ? 'candidate' : (scenario === 'first' ? '' : 'previous'));
if (args.startsWith('inspect')) console.log(args.includes('.Image') ? 'sha256:previous' : (['health', 'first'].includes(scenario) ? 'unhealthy' : 'healthy'));
if (args.startsWith('exec')) {
 if (args.includes('untrusted.invalid')) { console.log('HTTP/1.1 421 Misdirected Request'); process.exit(1); }
 if (args.includes('__finder_missing_item__')) { console.log('HTTP/1.1 ' + (scenario === 'not-found' ? '200 OK' : '404 Not Found')); process.exit(scenario === 'not-found' ? 0 : 1); }
 if (args.includes('--server-response')) console.log('HTTP/1.1 200 OK\\n' + (scenario === 'headers' ? '' : 'Content-Security-Policy: default-src \\'self\\'\\nCross-Origin-Opener-Policy: same-origin\\nCross-Origin-Resource-Policy: same-origin\\nStrict-Transport-Security: max-age=31536000\\nX-Content-Type-Options: nosniff\\nX-Frame-Options: DENY'));
}
`;
    for (const tool of ["docker", "npm", "curl"]) writeFileSync(join(bin, tool), shim, { mode: 0o755 });
    const logPath = join(dir, "commands.log");
    writeFileSync(logPath, "");
    const env = { ...process.env, PATH: `${bin}:${process.env.PATH}`, DEPLOY_TEST_SCENARIO: scenario, DEPLOY_TEST_LOG: logPath, DEPLOY_TEST_MARKER: join(dir, "started") };
    // Host-machine deployment preferences must never change fixture outcomes.
    for (const key of ["HOMEPAGE_BIND_ADDRESS", "HOMEPAGE_PORT", "HOMEPAGE_PUBLIC_ORIGIN", "VERIFY_PUBLIC_ORIGIN", "BUILDKIT_PROGRESS"]) delete env[key];
    if (scenario === "environment-override") Object.assign(env, { VERIFY_PUBLIC_ORIGIN: "1", HOMEPAGE_PORT: "5180", HOMEPAGE_PUBLIC_ORIGIN: "https://samuelzhang.dev" });
    if (scenario === "environment-disable") env.VERIFY_PUBLIC_ORIGIN = "0";
    if (scenario === "progress-override") env.BUILDKIT_PROGRESS = "tty";
    const result = spawnSync("bash", [join(checkout, "deploy.sh"), ...(scenario === "local" ? ["--local"] : [])], {
      cwd: dir, encoding: "utf8", timeout: 20_000,
      env,
    });
    assert.ifError(result.error);
    const log = readFileSync(logPath, "utf8");
    const output = result.stdout + result.stderr;
    assert.equal(result.status, ["success", "local", "public", "public-legacy", "environment-override", "environment-disable", "crlf", "progress-override"].includes(scenario) ? 0 : 1, `${scenario}: ${output}`);
    if (scenario === "success" || scenario === "local") {
      assert.match(log, /npm ci --include=dev --no-fund --no-audit/);
      assert.match(log, /npm run check:orbitals/);
      assert.match(log, /npm run check:security/);
      assert.match(log, /npm run check:profile/);
      assert.match(log, /npm run check:graph/);
      assert.match(log, /npm run check:deploy -- --docker-context/);
      assert.match(log, /BUILDKIT_PROGRESS=plain/);
      assert.ok(log.indexOf("npm run check:profile") < log.indexOf("docker compose build"), "Profile evidence must be checked before building");
      assert.ok(log.indexOf("npm run check:graph") < log.indexOf("docker compose build"), "Graph provenance must be checked before building");
      assert.ok(log.indexOf("npm run check:deploy -- --docker-context") < log.indexOf("docker compose build"), "The real Docker context must be checked before building");
      for (const locale of ["en-gb", "en-us", "zh-cn", "zh-tw"]) {
        assert.ok(log.includes(`/${locale}/orbitals`));
        assert.ok(log.includes(`/${locale}/settings`));
      }
      assert.ok(log.includes("/__finder_missing_item__"));
      assert.ok(!log.includes("docker tag"));
      assert.equal(readFileSync(join(checkout, ".env"), "utf8"), "VERIFY_PUBLIC_ORIGIN=0\n");
    }
    if (scenario === "success") {
      assert.equal(readFileSync(join(checkout, "fixture.txt"), "utf8"), "updated\n");
      assert.match(output, /UPDATED_SCRIPT/);
    }
    if (["dirty", "untracked", "ahead", "branch", "install", "build", "port", "port-octal", "port-overflow", "port-zero", "lookup", "inspect", "empty-image", "invalid-verification", "literal-env"].includes(scenario)) assert.ok(!log.includes("compose up"), scenario);
    if (scenario === "public" || scenario === "public-legacy") {
      assert.ok(log.includes("Host: samuelzhang.dev"));
      assert.ok(log.includes("https://samuelzhang.dev/en-gb/orbitals"));
      assert.ok(!log.includes("me.samuelzhang.co.uk"));
    }
    if (scenario === "environment-override") { assert.match(log, /curl /); assert.match(output, /ready on 0\.0\.0\.0:5180/); }
    if (scenario === "environment-disable") assert.ok(!log.includes("curl "));
    if (scenario === "progress-override") assert.match(log, /BUILDKIT_PROGRESS=tty/);
    if (scenario === "crlf") assert.match(log, /curl /);
    if (scenario === "literal-env") assert.equal(spawnSync("test", ["-e", join(checkout, "env-executed")]).status, 1);
    if (["health", "headers", "not-found", "public-redirect"].includes(scenario)) {
      assert.match(log, /docker tag sha256:previous samuel-homepage:production/);
      assert.match(log, /compose up -d --no-build --force-recreate/);
    }
    if (scenario === "first") assert.match(log, /compose rm --stop --force samuel-homepage/);
    if (scenario === "dirty") assert.equal(readFileSync(join(checkout, "fixture.txt"), "utf8"), "local edit\n");
    checks++;
    console.log(`PASS deployment: ${scenario}`);
  }
  console.log(`${checks} deployment scenarios passed (mocked Docker/npm, real local Git).`);
} finally {
  rmSync(root, { recursive: true, force: true });
}
