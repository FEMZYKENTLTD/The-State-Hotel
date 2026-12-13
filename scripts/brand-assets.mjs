import fs from "node:fs";
import { launchBrowser, newPage, closeBrowser } from "./browser.mjs";

const BASE = process.env.BASE_URL ?? "http://localhost:4173";
const OUT = "public";

async function main() {
  const browser = await launchBrowser();
  const page = await newPage(browser, { width: 1440, height: 900, deviceScaleFactor: 6 });
  await page.goto(`${BASE}/`, { waitUntil: "networkidle0" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForSelector(".brand__mark");
  const mark = await page.$(".brand__mark");
  const png = await mark.screenshot({ type: "png" });
  fs.writeFileSync(`${OUT}/mark-source.png`, png);
  console.log("mark captured:", png.length, "bytes");
  await closeBrowser(browser);
}

await main();
