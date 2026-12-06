// Run against the unpacked release with the setup documented in docs/launch-checklist.md.
const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");

async function main() {
  const origin = process.env.SITE_URL || "http://127.0.0.1:8000";
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH,
    channel: process.env.CHROME_PATH ? undefined : "chrome",
    headless: true,
  });
  try {
    await require("./language.cjs")(browser, origin);
    const context = await browser.newContext({ locale: "en", reducedMotion: "reduce" });
    const page = await context.newPage();
    const errors = [];
    const requests = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("response", response => {
      if (response.status() >= 400) errors.push(response.url());
    });
    page.on("request", request => requests.push(request.url()));
    await page.goto(origin + "/?lang=de#prvic");
    const language = page.locator("#language");
    const currentLanguage = () => page.locator("html").getAttribute("lang");
    assert.equal(await currentLanguage(), "de");
    await language.selectOption("sl");
    assert.equal(new URL(page.url()).hash, "#prvic");
    await page.goBack();
    assert.equal(await currentLanguage(), "de");
    await page.goForward();
    assert.equal(await currentLanguage(), "sl");

    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      for (const lang of ["en", "hr", "de", "sl"]) {
        await language.selectOption(lang);
        assert.equal(await currentLanguage(), lang);
        const extent = await page.evaluate(() => document.documentElement.scrollWidth);
        assert.ok(extent <= width, `${lang} at ${width}px has width ${extent}`);
      }
    }

    const gallery = page.locator("[data-gallery]").first();
    await gallery.focus();
    await page.keyboard.press("Enter");
    assert.equal(await page.locator("#gallery-dialog").isVisible(), true);
    await page.keyboard.press("Escape");
    assert.equal(await gallery.evaluate(el => el === document.activeElement), true);

    for (const [id, total] of [["tijat", 9], ["prvic", 10], ["zlarin", 8]]) {
      const details = page.locator(`#${id} details`);
      assert.equal(await details.evaluate(el => el.open), false);
      await details.locator("summary").click();
      const links = page.locator(`#${id} [data-gallery]`);
      await links.last().click();
      assert.equal(await page.locator("#gallery-count").textContent(), `${total} / ${total}`);
      assert.ok((await page.locator("#gallery-description").textContent()).trim());
      await page.locator("#gallery-next").click();
      assert.equal(await page.locator("#gallery-count").textContent(), `1 / ${total}`);
      assert.equal(await page.locator("#gallery-image").evaluate(img => img.src),
        await links.first().evaluate(link => link.href));
      await page.keyboard.press("ArrowLeft");
      assert.equal(await page.locator("#gallery-count").textContent(), `${total} / ${total}`);
      await page.keyboard.press("Escape");
      assert.ok(await links.last().evaluate(link => link === document.activeElement));
    }
    assert.equal(await page.locator("#prices tbody tr").count(), 7);
    assert.match(await page.locator("#prices tbody tr").nth(3).textContent(), /85 €.*65 €/);

    const apartment = page.locator("#inq-apartment");
    for (const name of ["Tijat", "Prvić", "Zlarin"]) {
      await page.locator(`[data-apartment="${name}"]`).first().click();
      assert.equal(await apartment.inputValue(), name);
    }
    await apartment.selectOption("Prvić");
    await page.locator("#inq-arrival").fill("2027-07-03");
    await page.locator("#inq-departure").fill("2027-07-03");
    await page.locator("#inquiry-copy").click();
    assert.equal(await page.locator("#inq-departure").getAttribute("aria-invalid"), "true");
    await page.locator("#inq-departure").fill("2027-07-10");
    await page.locator("#inq-children").fill("1");
    await page.locator("#inq-message").fill("Prvić & obitelj");
    // Cover a blocked clipboard, then the granted path in the same browser.
    await page.evaluate(() => Object.defineProperty(navigator, "clipboard", {
      configurable: true, value: { writeText: async () => { throw new Error("blocked"); } }
    }));
    const drafts = new Set();
    for (const lang of ["en", "hr", "de", "sl"]) {
      await language.selectOption(lang);
      await page.locator("#inquiry-copy").click();
      await page.locator("#inquiry-draft").waitFor({ state: "visible" });
      const draft = await page.locator("#inquiry-draft").inputValue();
      assert.ok(draft.includes("Prvić & obitelj"));
      drafts.add(draft);
    }
    assert.equal(drafts.size, 4);
    await page.evaluate(() => delete navigator.clipboard);
    await context.grantPermissions(["clipboard-read", "clipboard-write"], { origin });
    await page.locator("#inquiry-copy").click();
    assert.ok((await page.evaluate(() => navigator.clipboard.readText())).includes("Prvić & obitelj"));
    assert.ok(!decodeURI(page.url()).includes("obitelj"));
    assert.ok(!(await page.evaluate(() => JSON.stringify(localStorage))).includes("obitelj"));
    for (const url of requests) assert.equal(new URL(url).origin, origin, url);
    assert.deepEqual(errors, []);

    const fallback = await browser.newContext({ javaScriptEnabled: false });
    const plain = await fallback.newPage();
    await plain.goto(origin + "/?lang=hr");
    assert.equal(await plain.locator("html").getAttribute("lang"), "en");
    assert.ok(await plain.locator("a[href^='mailto:']").first().isVisible());
    console.log("PASS: history, 20 viewport/language combinations, galleries, three CTAs, dates, four drafts, clipboard, privacy, English fallback.");
  } finally {
    await browser.close();
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
