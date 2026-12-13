import fs from "node:fs";
import { launchBrowser, newPage, closeBrowser } from "./browser.mjs";

const BASE = process.env.BASE_URL ?? "http://localhost:4173";
const OUT = process.env.OUT_DIR ?? "/tmp/qa-shots";
const ROUTES = [
  { path: "/", name: "home" },
  { path: "/about", name: "about" },
  { path: "/stay", name: "stay" },
  { path: "/dining", name: "dining" },
  { path: "/visit", name: "visit" },
];
const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
];

fs.mkdirSync(OUT, { recursive: true });

async function main() {
  const browser = await launchBrowser();
  const summary = [];
  for (const viewport of VIEWPORTS) {
    for (const route of ROUTES) {
      const page = await newPage(browser, viewport);
      await page.goto(`${BASE}${route.path}`, { waitUntil: "networkidle0" });
      await page.evaluate(() => document.fonts.ready);
      await page.evaluate(() => document.documentElement.style.scrollBehavior = "auto");
      await page.evaluate(async () => {
        const step = window.innerHeight * 0.8;
        for (let y = 0; y < document.body.scrollHeight; y += step) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 30));
        }
        window.scrollTo(0, 0);
        await new Promise((r) => setTimeout(r, 400));
      });
      const metrics = await page.evaluate(() => ({
        height: document.documentElement.scrollHeight,
        width: document.documentElement.scrollWidth,
        title: document.title,
      }));
      const file = `${OUT}/${viewport.name}-${route.name}.png`;
      await page.screenshot({ path: file, fullPage: true });
      summary.push({ viewport: viewport.name, route: route.name, ...metrics, file });
      await page.close();
    }
  }
  await closeBrowser(browser);
  console.log(JSON.stringify(summary, null, 2));
}

await main();
