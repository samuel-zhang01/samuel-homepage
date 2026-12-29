// Run against an isolated production build with the external CI Playwright.
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const playwright = require(process.env.PLAYWRIGHT_CORE_PATH);
const origin = process.env.REVIEW_ORIGIN;
assert.ok(origin, "Set REVIEW_ORIGIN to the compiled preview");
const engine = process.env.BROWSER_ENGINE ?? "chromium";
const browser = await playwright[engine].launch();
const finance = "ocean-depths-finance";
const project = '[data-app-id="project"]';
const archive = '[data-app-id="projects"]';
const activity = '[data-app-id="projectActivity"]';
const indexPath = "/search/project-text-en-gb.json";
const tests = [];

function check(name, run, locale = "en-GB") {
  tests.push({ name, run, locale });
}

async function open(page, search) {
  await page.goto(`${origin}/en-gb/projects?${search}`, { waitUntil: "networkidle" });
  await page.waitForFunction(() => document.documentElement.dataset.reduceEffects !== undefined);
}

async function openDetailedFind(page) {
  await page.keyboard.press("Control+k");
  const finder = page.locator("dialog[open]");
  await finder.locator("#finder-search").fill("penny-close");
  await finder.getByRole("checkbox", { name: "Detailed search" }).check();
  return finder;
}

check("The project filter accepts edits only once it can keep them", async page => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.addInitScript(() => sessionStorage.setItem("samuel-mobile-window-guide", "seen"));
  let resume;
  const scriptsReady = new Promise(resolve => { resume = resolve; });
  await page.route("**/*.js*", async route => {
    if (route.request().resourceType() === "script") await scriptsReady;
    await route.continue();
  });
  const input = page.locator(`${archive} input[type=search]`);
  try {
    await page.goto(`${origin}/en-gb/projects?view=files&q=penny-close`, { waitUntil: "commit" });
    await input.waitFor();
    assert.equal(await input.isEditable(), false, "Server HTML must not accept text that hydration would discard");
  } finally {
    resume();
  }
  await input.fill("confirm example booking");
  await page.locator(`${archive} [data-project-slug="coverd-yasa"]`).waitFor();
  assert.equal(await input.inputValue(), "confirm example booking");
  assert.equal(new URL(page.url()).searchParams.get("q"), "confirm example booking");
});

check("Maximized Projects defers covered launchers and restores all identities on zoom", async (page, requests) => {
  await open(page, "view=files");
  const window = page.locator(archive);
  await window.locator("[data-project-slug]").first().waitFor();
  assert.ok(!requests.includes("/system7-icons/mail.png"), "Covered desktop mail must not download");
  assert.equal(await page.locator(".desktop-icons img").count(), 0);
  await page.locator(".desktop-icon").first().evaluate(button => button.focus());
  assert.equal(await page.locator(".desktop-icon:focus").count(), 0, "Keyboard focus must not disappear behind a maximized window");
  const zoom = window.locator(".window-zoom");
  await zoom.focus();
  await page.keyboard.press("Enter");
  await page.waitForFunction(() => {
    const images = [...document.querySelectorAll(".desktop-icons img")];
    return images.length === document.querySelectorAll(".desktop-icon").length &&
      images.some(image => image.dataset.system7Icon === "ultraconvert") && images.every(image => image.complete && image.naturalWidth > 0);
  });
  assert.ok(requests.includes("/system7-icons/mail.png"));
  await zoom.click();
  await window.locator(".window-close").click();
  await page.locator('.desktop-icons img[data-system7-icon="mail"]').waitFor();
  assert.equal(await page.locator(".desktop-icons").evaluate(node => node.inert), false);
});

check("Direct demo downloads only its foreground content, then reveals both backing windows", async (page, requests) => {
  await open(page, `project=${finance}&view=demo`);
  await page.locator(`${activity} [data-locale] h2`).first().waitFor();
  assert.equal(await page.locator(`${archive} [data-project-slug]`).count(), 0);
  assert.equal(await page.locator(`${project} article`).count(), 0);
  assert.ok(!requests.some(path => path.includes("finance-net-worth")), "Covered screenshots must not download");
  if (engine === "chromium") {
    const bytes = await page.evaluate(() => performance.getEntriesByType("resource").reduce((sum, entry) => sum + entry.encodedBodySize, 0));
    assert.ok(bytes > 0 && bytes < 1.5 * 1024 * 1024, `Demo resource budget exceeded: ${bytes} bytes`);
    const scripts = await page.evaluate(() => performance.getEntriesByType("resource")
      .filter(entry => entry.name.endsWith(".js")).reduce((sum, entry) => sum + entry.encodedBodySize, 0));
    assert.ok(scripts > 0 && scripts < 440 * 1024, `Direct demo scripts: ${scripts} bytes`);
  }
  await page.evaluate(() => performance.clearResourceTimings());
  await page.locator(`${activity} .window-close`).click();
  await page.locator(`${project}.is-active article h1`).waitFor();
  if (engine === "chromium") {
    // A second wave of article scripts would queue behind several MiB of
    // desktop artwork on a limited connection. Compare request order so the
    // check does not depend on the speed of the machine running the test.
    const lateScripts = await page.evaluate(() => {
      const resources = performance.getEntriesByType("resource");
      const firstIcon = Math.min(...resources.filter(r => r.name.includes("/system7-icons/")).map(r => r.startTime));
      return resources.filter(r => r.name.endsWith(".js") && r.startTime > firstIcon).map(r => r.name);
    });
    assert.deepEqual(lateScripts, [], "Article scripts start before newly exposed desktop artwork");
  }
  await page.locator(`${archive} [data-project-slug]`).first().waitFor();
  await page.locator(`${project} .window-close`).click();
  await page.locator(`${archive}.is-active input[type="search"]`).waitFor();
});

check("A direct scientific demo preserves the experiment controls when styles load in chunks", async page => {
  await open(page, "project=safety-critical-ai&view=demo");
  const button = page.locator(activity).getByRole("button", { name: "Watch the population move", exact: true });
  await button.waitFor();
  const spacing = await button.evaluate(element => {
    const { minHeight, padding } = getComputedStyle(element);
    return { minHeight, padding };
  });
  assert.deepEqual(spacing, { minHeight: "38px", padding: "7px 10px" });
});

check("A slow document library gives the linked record focus when it becomes ready", async page => {
  await open(page, "view=map&node=experience%3Apfizer");
  const link = page.locator(archive).getByRole("link", { name: /GROWMAT external showcase/ });
  await link.waitFor();
  let release;
  const held = new Promise(resolve => { release = resolve; });
  await page.route("**/_next/static/chunks/*.js", async route => { await held; await route.continue(); });
  try {
    await link.focus();
    await page.keyboard.press("Enter");
    const target = page.locator('[data-app-id="documents"].is-active');
    await target.locator(".window-close").waitFor();
    await page.waitForFunction(() => document.activeElement?.closest('[data-app-id="documents"]'));
    assert.equal(await target.locator(".documents-library").count(), 0, "The library stays out of the graph bundle");
  } finally {
    release();
  }
  await page.waitForFunction(() => document.activeElement?.id === "growmat-showcase");
  assert.ok(await page.locator("#growmat-showcase.is-active").isVisible());
  await page.goBack();
  await page.locator(`${archive}.is-active`).waitFor();
  assert.equal(new URL(page.url()).searchParams.get("node"), "experience:pfizer");
});

check("Project search and Find share one validated index and preserve the current search", async (page, requests) => {
  await open(page, "view=files");
  const search = page.locator(`${archive} input[type="search"]`);
  assert.ok(!requests.includes(indexPath), "Empty searches leave the index unloaded");
  await search.fill("penny-close");
  await page.locator(`${archive} [data-project-slug="${finance}"]`).waitFor();
  const finder = await openDetailedFind(page);
  await finder.locator(`#finder-project-${finance}`).waitFor();
  await page.keyboard.press("Escape");
  assert.equal(await search.inputValue(), "penny-close");
  assert.equal(requests.filter(path => path === indexPath).length, 1);
});

check("Search normalizes accented text and capitals independently of the browser language", async page => {
  await open(page, "view=files");
  await page.locator(`${archive} input[type="search"]`).fill("FÍNANCE penny-close");
  await page.locator(`${archive} [data-project-slug="${finance}"]`).waitFor();
}, "tr-TR");

check("An outstanding detailed index is shared, and dismissing Find keeps Projects searching", async (page, requests) => {
  let release;
  const held = new Promise(resolve => { release = resolve; });
  await page.route(`**${indexPath}`, async route => { await held; await route.continue(); });
  try {
    await open(page, "view=files");
    const pending = page.waitForRequest(request => new URL(request.url()).pathname === indexPath);
    await page.locator(`${archive} input[type="search"]`).fill("penny-close");
    await pending;
    const finder = await openDetailedFind(page);
    await finder.locator('#finder-results[aria-busy="true"]').waitFor();
    await page.keyboard.press("Escape");
    await finder.waitFor({ state: "detached" });
  } finally {
    release();
  }
  await page.locator(`${archive} [data-project-slug="${finance}"]`).waitFor();
  assert.equal(requests.filter(path => path === indexPath).length, 1);
});

check("Retry in Find also recovers an open Projects search after a shared failure", async (page, requests) => {
  await page.route(`**${indexPath}`, route => route.fulfill({ status: 503 }), { times: 1 });
  await open(page, "view=files");
  const search = page.locator(`${archive} input[type="search"]`);
  const message = page.locator(archive).getByText(/Detailed search is unavailable/);
  await search.fill("penny-close");
  await message.waitFor();
  const finder = await openDetailedFind(page);
  await finder.getByRole("button", { name: "Try again" }).click();
  await finder.locator(`#finder-project-${finance}`).waitFor();
  await page.keyboard.press("Escape");
  await message.waitFor({ state: "hidden", timeout: 3000 });
  await page.locator(`${archive} [data-project-slug="${finance}"]`).waitFor();
  assert.equal(await search.inputValue(), "penny-close");
  assert.equal(requests.filter(path => path === indexPath).length, 2);
});

check("An invalid index never poisons the cache or disables name search", async page => {
  await page.route(`**${indexPath}`, route => route.fulfill({ json: { version: 1, documents: [] } }), { times: 1 });
  await open(page, "view=files");
  const finder = await openDetailedFind(page);
  const retry = finder.getByRole("button", { name: "Try again" });
  await retry.waitFor();
  await finder.locator("#finder-search").fill("settings");
  await finder.locator("#finder-app-settings").waitFor();
  await finder.locator("#finder-search").fill("penny-close");
  await retry.click();
  await finder.locator(`#finder-project-${finance}`).waitFor();
});

try {
  for (const { name, run, locale } of tests) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, locale });
    const requests = [];
    const errors = [];
    page.on("request", request => requests.push(new URL(request.url()).pathname));
    page.on("pageerror", error => errors.push(error.message));
    page.setDefaultTimeout(15000);
    try {
      await run(page, requests);
      assert.deepEqual(errors, []);
      console.log(`PASS ${name}`);
    } catch (error) {
      console.error(`FAIL ${name}`, error);
      process.exitCode = 1;
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}
