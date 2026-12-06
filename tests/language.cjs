const assert = require("node:assert/strict");

// Exercise the real inline dictionaries, the browser's history and its storage policy.
module.exports = async function checkLanguages(browser, origin) {
  const context = await browser.newContext({ locale: "de-DE" });
  try {
    const page = await context.newPage();
    const missing = [];
    page.on("console", message => {
      if (message.text().includes("Missing translation:")) missing.push(message.text());
    });
    await page.goto(origin + "/?lang=xx#tijat");
    const lang = () => page.locator("html").getAttribute("lang");
    assert.equal(await lang(), "de");
    await page.locator("#language").selectOption("hr");
    await page.goBack();
    assert.equal(await lang(), "de");
    assert.equal(new URL(page.url()).hash, "#tijat");
    await page.goto(origin + "/");
    assert.equal(await lang(), "hr");

    for (const code of ["en", "hr", "de", "sl"]) {
      await page.goto(origin + "/?lang=" + code);
      assert.equal(await lang(), code);
      const faults = await page.evaluate(() => {
        const failures = [];
        for (const attribute of ["data-i18n", "data-i18n-alt", "data-i18n-content",
          "data-i18n-aria-label", "data-i18n-title", "data-i18n-placeholder"]) {
          for (const element of document.querySelectorAll("[" + attribute + "]")) {
            const value = attribute === "data-i18n" ? element.textContent
              : element.getAttribute(attribute.slice("data-i18n-".length));
            if (!value?.trim() || /\{\d+\}|\bundefined\b/.test(value)) {
              failures.push(element.getAttribute(attribute));
            }
          }
        }
        return failures;
      });
      assert.deepEqual(faults, [], code);
      const variants = await page.evaluate(() =>
        Object.values(window.inquiryTranslations).map(dict => Object.keys(dict).sort()));
      for (const keys of variants) assert.deepEqual(keys, variants[0], code);
      assert.match(await page.locator("[data-i18n=tijatMeta]").textContent(), /38.*8/);
    }
    assert.deepEqual(missing, []);
  } finally {
    await context.close();
  }

  const blocked = await browser.newContext({ locale: "fr-FR" });
  try {
    await blocked.addInitScript(() => {
      Object.defineProperty(window, "localStorage", {
        get() { throw new DOMException("Storage unavailable", "SecurityError"); }
      });
    });
    const page = await blocked.newPage();
    await page.goto(origin + "/?lang=unknown#inquiry");
    assert.equal(await page.locator("html").getAttribute("lang"), "en");
    await page.locator("#language").selectOption("sl");
    assert.equal(await page.locator("html").getAttribute("lang"), "sl");
    assert.equal(new URL(page.url()).hash, "#inquiry");
  } finally {
    await blocked.close();
  }
};
