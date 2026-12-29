// Run against a compiled preview with Playwright outside the site's dependencies.
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
assert.ok(process.env.PLAYWRIGHT_CORE_PATH, "Provide an external Playwright installation.");
const engine = process.env.BROWSER_ENGINE ?? "chromium";
const origin = process.env.REVIEW_ORIGIN ?? "http://127.0.0.1:5190";
const browser = await require(process.env.PLAYWRIGHT_CORE_PATH)[engine].launch(
  engine === "chromium" ? { ignoreDefaultArgs: ["--hide-scrollbars"] } : {},
);
const failures = [];
let checks = 0;

try {
  for (const locale of ["en-gb", "en-us", "zh-cn", "zh-tw"]) {
    for (const [width, height] of [[1280, 900], [320, 568]]) {
      const phone = width === 320;
      const page = await browser.newPage({
        viewport: { width, height }, hasTouch: phone, isMobile: phone && engine !== "firefox",
        reducedMotion: "reduce",
      });
      const check = (valid, message) => {
        checks++;
        if (!valid) failures.push(`${locale} ${page.viewportSize().width} · ${message}`);
      };
      page.on("pageerror", error => failures.push(error.message));
      await page.addInitScript(() => {
        sessionStorage.setItem("samuel-system7-boot", "seen");
        sessionStorage.setItem("samuel-mobile-window-guide", "seen");
      });
      const app = page.locator(".mac-window.is-active");
      const painted = () => page.evaluate(() =>
        new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
      const pressAndCancel = async control => {
        const background = () => control.evaluate(el => getComputedStyle(el).backgroundColor);
        await page.mouse.move(1, 130);
        await painted();
        const resting = await background();
        await control.hover();
        await page.mouse.down();
        await painted();
        const pressed = await background();
        await page.mouse.move(1, 130);
        await page.mouse.up();
        await painted();
        return { resting, pressed, released: await background() };
      };
      const tabBackTo = async control => {
        await control.focus();
        await page.keyboard.press("Tab");
        await page.keyboard.press("Shift+Tab");
        await painted();
        await control.evaluate(el => {
          if (document.activeElement !== el) throw new Error("Keyboard did not return to the intended control");
        });
      };
      const visit = async route => {
        const response = await page.goto(`${origin}/${locale}/${route}`);
        assert.ok(response.ok(), route);
        await page.waitForFunction(() => document.documentElement.dataset.reduceEffects !== undefined);
        await app.waitFor();
        await page.evaluate(() => document.fonts.ready);
      };

      await visit("about");
      if (phone) {
        const action = await app.locator(".about-start button").first().boundingBox();
        const pane = await app.locator(".mac-window__content").boundingBox();
        check(action.height >= 44 && action.y + action.height <= pane.y + pane.height,
          "The first profile action fits in the initial reading pane at touch size");
      } else {
        const labels = page.locator(".desktop-icon__label");
        await labels.first().waitFor();
        check(await labels.evaluateAll(items => items.every(item => {
          const style = getComputedStyle(item);
          return style.backgroundColor === "rgba(0, 0, 0, 0)"
            && item.scrollWidth <= item.clientWidth + 1;
        })), "Unselected desktop names sit directly on the wallpaper and fit their launchers");
        const icon = page.locator(".desktop-icon").first();
        await tabBackTo(icon);
        check(await icon.locator(".desktop-icon__label").evaluate(el =>
          getComputedStyle(el).backgroundColor === "rgb(17, 23, 122)"), "Keyboard selection uses navy");
      }

      const language = page.locator(".menu-language > button");
      await language.focus();
      await page.keyboard.press("ArrowDown");
      const menu = page.getByRole("menu");
      await menu.locator("button:focus").waitFor();
      const checked = menu.getByRole("menuitemradio", { checked: true });
      check(await checked.evaluate(el => getComputedStyle(el, "::before").content !== "none"),
        "The saved language has a checkmark independent of focus");
      await page.keyboard.press("ArrowDown");
      await menu.getByRole("menuitemradio").last().hover();
      await painted();
      check(await menu.getByRole("menuitemradio").evaluateAll(rows => {
        const highlighted = rows.filter(el => getComputedStyle(el).backgroundColor === "rgb(17, 23, 122)");
        return highlighted.length === 1 && highlighted[0] === document.activeElement;
      }), "Only the keyboard destination gets the navy highlight when a pointer rests elsewhere");
      await page.keyboard.press("Escape");
      check(await language.evaluate(el => el === document.activeElement), "Escape returns to the language menu trigger");

      const hint = page.locator(".desktop-hint");
      check(!await hint.isVisible(), "Open windows never leave a fragment of the desktop instructions visible");
      await app.locator(".window-close").click();
      await page.locator(".desktop-icons img").first().waitFor();
      const shortcut = page.locator('a.desktop-icon[href="https://ultraconvert.samuelzhang.dev/"]');
      check(await shortcut.count() === 1 && await shortcut.getAttribute("target") === "_blank" &&
        await shortcut.locator('[data-system7-frame="ultraconvert"]').count() === 1,
        "UltraConvert has a direct desktop link with its canonical project icon");
      const destination = "https://ultraconvert.samuelzhang.dev/";
      await page.context().route(destination, route => route.fulfill({ contentType: "text/html", body: "<title>UltraConvert</title>" }));
      const opened = page.waitForEvent("popup");
      if (phone) await shortcut.tap();
      else { await shortcut.focus(); await page.keyboard.press("Enter"); }
      const popup = await opened;
      await popup.waitForLoadState("domcontentloaded");
      check(popup.url() === destination && await popup.evaluate(() => window.opener === null),
        "The project shortcut opens the exact website in a separate tab");
      await popup.close();
      for (const [w, h] of phone ? [[320, 568], [568, 320]] : [[1280, 720], [1024, 600], [721, 540], [1440, 900]]) {
        await page.setViewportSize({ width: w, height: h });
        await painted();
        const help = await hint.boundingBox();
        const grid = await page.locator(".desktop-icons").boundingBox();
        check(phone ? !help : help && help.x + help.width < grid.x,
          "Empty desktop instructions leave room for the launchers and stay hidden on phones");
        check(await page.locator(".desktop-icons").evaluate(grid => {
          const menuBottom = document.querySelector(".system-menubar").getBoundingClientRect().bottom;
          const buttons = [...grid.querySelectorAll(".desktop-icon")];
          return buttons.length === Number(getComputedStyle(grid).getPropertyValue("--launcher-count")) &&
            grid.scrollHeight <= grid.clientHeight + 1 &&
            grid.scrollWidth <= grid.clientWidth + 1 && buttons.every(button => {
              const icon = button.querySelector("[data-system7-frame]").getBoundingClientRect();
              const label = button.querySelector(".desktop-icon__label").getBoundingClientRect();
              return icon.top >= menuBottom && icon.width === 48 && icon.height === 48 &&
                label.left >= 0 && label.right <= innerWidth && label.bottom <= innerHeight;
            });
        }), "All launchers fit below the menu in a single desktop view");
      }
      await page.setViewportSize({ width, height });
      for (const [route, selector, size] of [
        ["desk", "header", 48], ["skills", ".control-panel-intro", 48],
        ["documents", phone ? ".documents-library > button" : ".documents-library__title", phone ? 32 : 48],
      ]) {
        await visit(route);
        const icon = app.locator(selector + " [data-system7-frame]").first();
        await icon.waitFor();
        const box = await icon.boundingBox();
        check(box.width === size && box.height === size, `${route} uses the ${size}px icon frame`);
        if (route === "desk" && !phone) {
          const cards = app.locator('[class*="accessoryGrid"] > button');
          check(await cards.evaluateAll(items => {
            const rows = new Set(items.map(el => el.getBoundingClientRect().top));
            return items.length === 9 && rows.size === 3 &&
              [...rows].every(top => items.filter(el => el.getBoundingClientRect().top === top).length === 3);
          }), "Nine accessories form three balanced rows at the default window size");
        }
      }

      await visit("coverd");
      const example = app.locator("#coverd-example-cv");
      await example.waitFor();
      check(await example.evaluate(el => el.scrollHeight <= el.clientHeight + 1),
        "The entire initial application is visible before editing");
      if (phone) {
        const label = page.locator('.window-switcher button[aria-current="page"] > span:last-child');
        check(await label.evaluate(el => el.scrollWidth <= el.clientWidth + 1),
          "A single COVERD window has room for its full name in the phone switcher");
      }

      await visit("projects");
      const list = app.locator("aside").filter({ has: page.locator('input[type="search"]') });
      const search = list.locator('input[type="search"]');
      await search.waitFor();
      check(await search.evaluate(el => {
        const style = getComputedStyle(el);
        const context = document.createElement("canvas").getContext("2d");
        context.font = style.font;
        return context.measureText(el.placeholder).width <= el.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      }), "The whole localized search hint fits");
      const count = list.locator('[role="status"]').first();
      await count.waitFor();
      const total = await list.locator("button[data-project-slug]").count();
      check((await count.innerText()).includes(String(total)), "Visible status counts the current rows");
      check(await list.evaluate((el, number) => {
        const beforeRows = el.innerText.split(el.querySelector("button[data-project-slug] strong").innerText)[0];
        return beforeRows.split(String(number)).length === 2;
      }, total), "Only one project count appears before the list");
      if (!phone) {
        const visible = await list.locator("button[data-project-slug]").evaluateAll(rows =>
          rows.filter(row => row.getBoundingClientRect().bottom <= row.closest("aside").getBoundingClientRect().bottom).length);
        check(visible >= 5, "Five complete project rows fit at 1280 × 900");
      }

      const toolbar = app.locator("nav.s7-toolbar");
      await visit("projects?project=coverd-yasa");
      const website = toolbar.locator("a.is-primary");
      await website.waitFor();
      const live = await pressAndCancel(website);
      check(live.resting === "rgb(0, 0, 0)" && live.pressed === "rgb(255, 255, 255)" && live.released === live.resting,
        "A live website inverts during a press and restores its black face after dragging away");

      await visit("projects?project=ultra-convert");
      const product = toolbar.locator("a.is-primary");
      await product.waitFor();
      check(await product.getAttribute("href") === "https://ultraconvert.samuelzhang.dev/" &&
        await toolbar.locator("button.is-primary").count() === 0,
        "UltraConvert opens the live product without an intermediate demo");
      const gallery = app.locator('[class*="ProjectVisualShowcase_gallery"]').first();
      const opening = app.locator('[class*="ProjectCaseBrief_opening"]').first();
      await gallery.waitFor();
      const galleryBox = await gallery.boundingBox();
      const openingBox = await opening.boundingBox();
      check(phone ? galleryBox.y > openingBox.y + openingBox.height :
        galleryBox.x >= openingBox.x + openingBox.width && Math.abs(galleryBox.y - openingBox.y) <= 1,
        "UltraConvert screenshots follow the story on phones and align beside it in wide windows");

      await visit("projects?project=neural-cfd-surrogates");
      const launch = toolbar.locator(".is-primary").first();
      await launch.waitFor();
      const controls = await toolbar.locator("button:visible, a:visible").evaluateAll(elements =>
        elements.map(el => el.getBoundingClientRect().height));
      check(controls.every(h => phone ? h >= 44 : h >= 32 && h <= 44),
        "Project commands remain compact on desktop and touch sized on phones");
      const demo = await pressAndCancel(launch);
      check(demo.resting === "rgb(255, 255, 255)" && demo.pressed === "rgb(0, 0, 0)" && demo.released === demo.resting,
        "An internal launch inverts during a press and restores its paper face on cancellation");
      await tabBackTo(launch);
      check(await launch.evaluate(el => getComputedStyle(el).outlineStyle !== "none"),
        "Keyboard focus is visible on the outlined launch command");
      await page.keyboard.press("Space");
      await app.locator('[data-kind="demo"]').waitFor();
      const heading = toolbar.getByRole("heading", { level: 1 });
      check(await heading.count() === 1 && (await heading.boundingBox()).height <= 1,
        "The demo retains its accessible heading without repeating the window title in the toolbar");

      if (phone) {
        await visit("projects?project=regionspoof-uk&view=demo");
        const notice = app.locator("details summary").first();
        await notice.waitFor();
        const cue = await notice.boundingBox();
        const pane = await app.locator(".mac-window__content").boundingBox();
        check(cue.height >= 44 && cue.y + cue.height <= pane.y + pane.height,
          "RegionSpoof shows the full guidance disclosure before scrolling");
        await notice.tap();
        check(await notice.evaluate(el => el.parentElement.open), "The guidance opens by touch");

        for (const slug of ["course-recommender-audit", "air-quality-sensor-optimisation", "cprot-spectroscopy-plotter"]) {
          await visit(`projects?project=${slug}&view=demo`);
          const options = app.locator('input:is([type="checkbox"], [type="radio"]):visible');
          await options.first().waitFor();
          check(await options.evaluateAll(items => items.every(el =>
            el.closest("label")?.getBoundingClientRect().height >= 44)),
            `${slug} offers a full touch target for each visible choice`);
        }
      }
      if (!phone) {
        for (const [slug, selector, viewport] of [
          ["causal-ope-lab", 'button:has(> span:text-is("Z"))'],
          ["cprot-spectroscopy-plotter", 'button:text-is("∧∧"), button:text-is("∨∨")'],
          ["molecular-recognition", 'fieldset button:has-text("Exaltenone")', { width: 768, height: 1024 }],
        ]) {
          if (viewport) await page.setViewportSize(viewport);
          await visit(`projects?project=${slug}&view=demo`);
          const buttons = app.locator(selector);
          await buttons.first().waitFor();
          check(await buttons.evaluateAll(items => items.every(button => {
            const bounds = button.getBoundingClientRect();
            const text = document.createRange();
            text.selectNodeContents(button);
            return [...text.getClientRects()].every(rect => rect.left >= bounds.left && rect.right <= bounds.right);
          })), `${slug} shows complete control labels inside their borders`);
        }
      }
      await page.close();
    }
  }
} finally {
  await browser.close();
}
console.log(`${engine} · ${checks} System 7 design checks · ${failures.length} problems`);
if (failures.length) {
  console.error(failures.join("\n"));
  process.exitCode = 1;
}
