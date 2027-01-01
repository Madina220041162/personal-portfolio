const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const page = await browser.newPage({ reducedMotion: "reduce" });
    page.on("pageerror", (e) => {
      console.error(e.message);
      process.exitCode = 1;
    });
    await page.goto(process.env.TEST_URL || "http://localhost:3117", {
      timeout: 90000,
    });
    await page.waitForSelector("h1");
    await page.evaluate(() => document.fonts.ready);
    console.log(
      await page.locator("meta[name=viewport]").getAttribute("content"),
      await page.locator("h1").innerText(),
    );
    const cdp = await page.context().newCDPSession(page);
    for (const width of [1920, 1440, 1024, 768, 390, 375, 320]) {
      for (const scale of [0.8, 1.25, 2, 1]) {
        await page.setViewportSize({
          width: Math.round(width / scale),
          height: Math.round(900 / scale),
        });
        await cdp.send("Emulation.setDeviceMetricsOverride", {
          width: Math.round(width / scale),
          height: Math.round(900 / scale),
          deviceScaleFactor: scale,
          mobile: false,
        });
        const errors = await page.evaluate(() =>
          Array.from(
            document.querySelectorAll(
              "body,section,article,button,a,h1,h2,form,aside,details",
            ),
          )
            .filter(
              (el) => el.clientWidth && el.scrollWidth > el.clientWidth + 1,
            )
            .map((el) => el.tagName + el.className),
        );
        if (errors.length) {
          console.log(width, scale, errors);
          process.exitCode = 1;
        }
        if (scale === 1 && [1440, 390].includes(width))
          await page.screenshot({ path: width + ".png" });
      }
    }
    await page.click(".menu");
    await page.click("nav a[href='#projects']");
    await page.getByText("AI & Research", { exact: true }).click();
    if ((await page.locator(".project").count()) !== 2) throw Error("filter");
    await page.locator("summary").first().click();
    await page.waitForSelector("details[open]");
    console.log("28 layout checks completed, menu, filter and details tested");
  } finally {
    await browser.close();
  }
})();
