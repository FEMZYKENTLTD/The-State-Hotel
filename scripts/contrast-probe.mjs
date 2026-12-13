// Manual measurement helper (not part of CI): samples the hero scrim and
// headline geometry in the dev server. Requires a running `npm run dev`.
import { launchBrowser, newPage } from "./browser.mjs";
const browser = await launchBrowser();
const page = await newPage(browser, { width: 1440, height: 900 });
await page.goto("http://localhost:4173/", { waitUntil: "networkidle0" });
await page.evaluate(() => document.fonts.ready);
const data = await page.evaluate(() => {
  const scrim = document.querySelector(".hero__scrim");
  const h1 = document.querySelector("#hero-title");
  const rect = h1.getBoundingClientRect();
  return {
    scrimBackground: scrim ? getComputedStyle(scrim).backgroundImage : null,
    h1: { x: rect.x, y: rect.y, w: rect.width, h: rect.height },
    heroHeight: document.querySelector(".hero").getBoundingClientRect().height,
    heroImage: document.querySelector(".hero__media-full img").getBoundingClientRect(),
    heroImageNatural: {
      w: document.querySelector(".hero__media-full img").naturalWidth,
      h: document.querySelector(".hero__media-full img").naturalHeight,
    },
  };
});
console.log(JSON.stringify(data, null, 2));
await browser.close();
