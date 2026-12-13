import fs from "node:fs";
import path from "node:path";
import { launchBrowser, newPage, closeBrowser } from "./browser.mjs";

const BASE = process.env.BASE_URL ?? "http://localhost:4173";
const ROUTES = ["/", "/about", "/stay", "/dining", "/visit"];
const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
];
const axeSource = fs.readFileSync(
  path.resolve("node_modules/axe-core/axe.min.js"),
  "utf8",
);

async function main() {
  const browser = await launchBrowser();
  let total = 0;
  for (const viewport of VIEWPORTS) {
    for (const route of ROUTES) {
      const page = await newPage(browser, viewport);
      try {
        await page.setViewport({ width: viewport.width, height: viewport.height });
        await page.goto(`${BASE}${route}`, { waitUntil: "networkidle0" });
        await page.evaluate(() => document.fonts.ready);
        // Freeze entrance transitions so contrast is measured on settled styles.
        await page.addStyleTag({
          content:
            "*{transition:none!important;animation:none!important}" +
            ".reveal{opacity:1!important;transform:none!important}",
        });
        await page.evaluate(() =>
          document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-in")),
        );
        await page.addScriptTag({ content: axeSource });
        // Expand the mobile menu so its links are audited too.
        if (viewport.width < 900) {
          const toggle = await page.$(".menu-toggle");
          if (toggle) {
            await toggle.click();
            await new Promise((r) => setTimeout(r, 250));
          }
        }
        await page.evaluate(() => document.documentElement.style.scrollBehavior = "auto");
        await page.evaluate(async () => {
          const step = window.innerHeight * 0.8;
          for (let y = 0; y < document.body.scrollHeight; y += step) {
            window.scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 30));
          }
          window.scrollTo(0, 0);
          await new Promise((r) => setTimeout(r, 250));
        });
        const result = await page.evaluate(async () => {
          const results = await window.axe.run(document, {
            runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"] },
          });
          return {
            violations: results.violations.map((v) => ({
              id: v.id,
              impact: v.impact,
              help: v.help,
              nodes: v.nodes.length,
              targets: v.nodes.slice(0, 3).map((n) => n.target.join(" ")),
              summary: v.nodes.slice(0, 1).map((n) => (n.failureSummary ?? "").slice(0, 200)),
            })),
            incomplete: results.incomplete.map((i) => ({ id: i.id, targets: i.nodes.length })),
            passes: results.passes.length,
          };
        });
        total += result.violations.length;
        console.log(`\n[${viewport.name}] ${route}`);
        if (result.violations.length === 0) {
          console.log("  no violations");
        }
        for (const v of result.violations) {
          console.log(`  ✗ ${v.id} (${v.impact}) ×${v.nodes} — ${v.help}`);
          for (const t of v.targets) console.log(`      target: ${t}`);
          for (const s of v.summary) console.log(`      ${s}`);
        }
        if (result.incomplete.length) {
          console.log(`  ~ ${result.incomplete.length} incomplete rules: ${result.incomplete.map((i) => i.id).join(", ")}`);
        }
      } catch (error) {
        console.log(`\n[${viewport.name}] ${route} — ERROR ${error.message}`);
      } finally {
        await page.close();
      }
    }
  }
  await closeBrowser(browser);
  console.log(`\nTotal axe violations: ${total}`);
  process.exitCode = total > 0 ? 1 : 0;
}

await main();
