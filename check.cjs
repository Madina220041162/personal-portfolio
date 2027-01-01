const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const page = await browser.newPage({ reducedMotion: "reduce" });
    page.on("pageerror", (e) => console.log(e.message));
    await page.goto("http://localhost:3117", { timeout: 100000 });
    await page.waitForSelector("h1", { timeout: 5000 });
    await page.evaluate(() => document.fonts.ready);
    for (const width of [1440, 820, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      console.log(
        width,
        await page.evaluate(() => [
          document.body.scrollWidth,
          ...Array.from(document.querySelectorAll("h1 div")).map(
            (el) => el.scrollWidth,
          ),
        ]),
      );
      if (width === 1440 || width === 390)
        await page.screenshot({ path: width + ".png" });
    }
    await page.click(".menu");
    await page.click("nav a[href='#projects']");
    await page.getByText("AI & Research", { exact: true }).click();
    console.log("filtered", await page.locator(".project").count());
    await page.locator("summary").first().click();
    console.log(await page.locator("details[open]").count());
  } finally {
    await browser.close();
  }
})();
