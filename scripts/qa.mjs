import { launchBrowser, newPage, closeBrowser } from "./browser.mjs";

const BASE = process.env.BASE_URL ?? "http://localhost:4173";
const ROUTES = ["/", "/about", "/stay", "/dining", "/visit", "/this-page-does-not-exist"];
const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "laptop", width: 1024, height: 768 },
  { name: "mobile", width: 390, height: 844 },
];

const report = [];
const failures = [];

function log(route, viewport, check, detail) {
  report.push({ route, viewport, check, detail });
  if (detail?.fatal) failures.push(`${route} @${viewport.name}: ${check} — ${detail.message}`);
}

async function runChecks(page, route, viewport) {
  const data = await page.evaluate(() => {
    const rect = (el) => {
      const r = el.getBoundingClientRect();
      return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) };
    };

    const parseColor = (value) => {
      const m = value.match(/rgba?\(([^)]+)\)/);
      if (!m) return null;
      const parts = m[1].split(",").map((p) => parseFloat(p.trim()));
      return { r: parts[0], g: parts[1], b: parts[2], a: parts.length > 3 ? parts[3] : 1 };
    };

    const luminance = (c) => {
      const channel = (v) => {
        const s = v / 255;
        return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
      };
      return 0.2126 * channel(c.r) + 0.7152 * channel(c.g) + 0.0722 * channel(c.b);
    };

    const backgroundOf = (el) => {
      if (el.closest(".hero")) return { r: 11, g: 18, b: 16, a: 1 };
      const layers = [];
      let node = el;
      while (node && node !== document.documentElement) {
        const bg = parseColor(getComputedStyle(node).backgroundColor);
        if (bg && bg.a > 0.001) layers.push(bg);
        node = node.parentElement;
      }
      let base = { r: 255, g: 255, b: 255, a: 1 };
      for (let i = layers.length - 1; i >= 0; i -= 1) {
        const layer = layers[i];
        base = {
          r: layer.r * layer.a + base.r * (1 - layer.a),
          g: layer.g * layer.a + base.g * (1 - layer.a),
          b: layer.b * layer.a + base.b * (1 - layer.a),
          a: 1,
        };
      }
      return base;
    };

    const contrast = (fg, bg) => {
      const l1 = luminance(fg);
      const l2 = luminance(bg);
      const [hi, lo] = l1 > l2 ? [l1, l2] : [l2, l1];
      return (hi + 0.05) / (lo + 0.05);
    };

    const overflow = [];
    const all = document.querySelectorAll("body *");
    for (const el of all) {
      if (el.closest("svg")) continue;
      const style = getComputedStyle(el);
      if (style.overflowX !== "visible") continue;
      if (el.scrollWidth - el.clientWidth > 2 && el.clientWidth > 0) {
        overflow.push({
          tag: el.tagName.toLowerCase(),
          cls: el.className?.toString().slice(0, 60),
          text: (el.textContent ?? "").trim().slice(0, 40),
          delta: el.scrollWidth - el.clientWidth,
          ...rect(el),
        });
      }
    }

    const lowContrast = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const text = node.textContent?.trim();
      if (!text || text.length < 2) continue;
      const el = node.parentElement;
      if (!el) continue;
      const style = getComputedStyle(el);
      if (style.visibility === "hidden" || style.display === "none") continue;
      const fg = parseColor(style.color);
      if (!fg) continue;
      const bg = backgroundOf(el);
      const ratio = contrast(fg, bg);
      const size = parseFloat(style.fontSize);
      const weight = parseInt(style.fontWeight, 10) || 400;
      const large = size >= 24 || (size >= 18.66 && weight >= 700) || size >= 18;
      const threshold = large ? 3 : 4.5;
      if (ratio < threshold) {
        lowContrast.push({
          tag: el.tagName.toLowerCase(),
          cls: el.className?.toString().slice(0, 40),
          text: text.slice(0, 44),
          ratio: Math.round(ratio * 100) / 100,
          size,
          color: style.color,
        });
      }
    }

    const images = Array.from(document.images).map((img) => ({
      src: img.getAttribute("src"),
      complete: img.complete,
      naturalWidth: img.naturalWidth,
      naturalHeight: img.naturalHeight,
      alt: img.getAttribute("alt"),
      rect: rect(img),
    }));

    const headings = Array.from(document.querySelectorAll("h1,h2,h3")).map((h) => ({
      tag: h.tagName.toLowerCase(),
      text: h.textContent.trim().slice(0, 60),
      size: Math.round(parseFloat(getComputedStyle(h).fontSize)),
    }));

    const links = Array.from(document.querySelectorAll("a[href]")).map((a) => ({
      href: a.getAttribute("href"),
      text: a.textContent.trim().slice(0, 40),
      rel: a.getAttribute("rel"),
      target: a.getAttribute("target"),
    }));

    const reveals = Array.from(document.querySelectorAll(".reveal")).map((el) => ({
      inView: el.classList.contains("is-in"),
      rect: rect(el),
    }));

    const fonts = {
      fraunces: document.fonts.check('16px "Fraunces Variable"'),
      manrope: document.fonts.check('16px "Manrope Variable"'),
      loaded: Array.from(document.fonts).filter((f) => f.status === "loaded").length,
    };

    const cssVars = getComputedStyle(document.documentElement);
    const bodyBg = getComputedStyle(document.body).backgroundColor;

    return {
      title: document.title,
      url: location.pathname,
      innerWidth: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      bodyHeight: document.body.scrollHeight,
      bodyBg,
      overflow,
      lowContrast: lowContrast.slice(0, 25),
      lowContrastCount: lowContrast.length,
      images,
      headings,
      links,
      reveals,
      fonts,
      visibleReveals: reveals.filter((r) => r.inView).length,
      totalReveals: reveals.length,
      cssVars: {
        ink: cssVars.getPropertyValue("--color-ink").trim(),
        bone: cssVars.getPropertyValue("--color-bone").trim(),
        teal: cssVars.getPropertyValue("--color-teal").trim(),
      },
    };
  });

  log(route, viewport.name, "title", { message: data.title });
  log(route, viewport.name, "horizontal-overflow", {
    fatal: data.scrollWidth > data.innerWidth + 1,
    message: `scrollWidth ${data.scrollWidth} > viewport ${data.innerWidth}`,
  });
  log(route, viewport.name, "font-loading", {
    fatal: !data.fonts.fraunces || !data.fonts.manrope,
    message: `fraunces=${data.fonts.fraunces} manrope=${data.fonts.manrope} loaded=${data.fonts.loaded}`,
  });
  log(route, viewport.name, "image-loading", {
    fatal: false,
    message: `${data.images.length} images; ${data.images.filter((i) => !i.complete || i.naturalWidth === 0).length} not yet loaded (lazy)`,
  });
  log(route, viewport.name, "h1-count", {
    fatal: data.headings.filter((h) => h.tag === "h1").length !== 1,
    message: `${data.headings.filter((h) => h.tag === "h1").length} h1`,
  });
  log(route, viewport.name, "low-contrast", {
    fatal: data.lowContrastCount > 0,
    message: `${data.lowContrastCount} text nodes below WCAG AA (first: ${JSON.stringify(data.lowContrast.slice(0, 3))})`,
  });
  log(route, viewport.name, "text-overflow", {
    fatal: data.overflow.length > 0,
    message: `${data.overflow.length} overflowing elements: ${JSON.stringify(data.overflow.slice(0, 5))}`,
  });
  log(route, viewport.name, "reveals", {
    fatal: false,
    message: `${data.visibleReveals}/${data.totalReveals} revealed`,
  });
  log(route, viewport.name, "external-links", {
    fatal: false,
    message: `${data.links.filter((l) => l.target === "_blank").length} target=_blank links`,
  });
  return data;
}

async function testInteractions(page, viewport) {
  const result = {};

  // Mobile menu
  if (viewport.width < 900) {
    const toggle = await page.$(".menu-toggle");
    if (toggle) {
      await toggle.click();
      await new Promise((r) => setTimeout(r, 300));
      result.menuOpen = await page.evaluate(() => !!document.querySelector(".mobile-menu"));
      result.menuHasLinks = await page.evaluate(() => document.querySelectorAll(".mobile-menu a").length);
      await page.keyboard.press("Escape");
      await new Promise((r) => setTimeout(r, 300));
      result.menuClosedAfterEscape = !(await page.evaluate(() => !!document.querySelector(".mobile-menu")));
    }
  }

  // Lightbox
  const firstGallery = await page.$(".gallery__item");
  if (firstGallery) {
    await firstGallery.click();
    await new Promise((r) => setTimeout(r, 300));
    result.lightboxOpen = await page.evaluate(() => !!document.querySelector('[role="dialog"]'));
    result.lightboxFocused = await page.evaluate(() => {
      const dialog = document.querySelector('[role="dialog"]');
      return !!dialog && dialog.contains(document.activeElement);
    });
    await page.keyboard.press("Escape");
    await new Promise((r) => setTimeout(r, 300));
    result.lightboxClosed = !(await page.evaluate(() => !!document.querySelector('[role="dialog"]')));
  }

  // Route navigation
  let aboutLink = await page.$('a[href="/about"]');
  if (viewport.width < 900) {
    const toggle = await page.$(".menu-toggle");
    if (toggle) {
      await toggle.click();
      await new Promise((r) => setTimeout(r, 300));
      aboutLink = await page.$('.mobile-menu__link[href="/about"]');
    }
  }
  if (aboutLink) {
    await aboutLink.click();
    await new Promise((r) => setTimeout(r, 700));
    result.navigatedToAbout = page.url().endsWith("/about");
  }

  return result;
}

async function main() {
  const browser = await launchBrowser();
  for (const viewport of VIEWPORTS) {
    for (const route of ROUTES) {
      const page = await newPage(browser, viewport);
      try {
        await page.goto(`${BASE}${route}`, { waitUntil: "networkidle0", timeout: 45000 });
        await page.evaluate(() => document.fonts.ready);
        await new Promise((r) => setTimeout(r, 700));
        await runChecks(page, route, viewport);
        log(route, viewport.name, "console-errors", {
          fatal: (page.__consoleErrors?.length ?? 0) > 0 || (page.__pageErrors?.length ?? 0) > 0,
          message: JSON.stringify({
            console: page.__consoleErrors ?? [],
            pageErrors: page.__pageErrors ?? [],
            failedRequests: page.__failedRequests ?? [],
            badResponses: page.__badResponses ?? [],
          }),
        });
        // Scroll through the page to trigger reveals, then re-check.
        await page.evaluate(async () => {
          const root = document.documentElement;
          const previous = root.style.scrollBehavior;
          root.style.scrollBehavior = "auto";
          const step = window.innerHeight * 0.8;
          for (let y = 0; y < document.body.scrollHeight; y += step) {
            window.scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 40));
          }
          window.scrollTo(0, 0);
          root.style.scrollBehavior = previous;
        });
        await new Promise((r) => setTimeout(r, 800));
        const imagesAfterScroll = await page.evaluate(() =>
          Array.from(document.images).map((img) => ({
            src: img.getAttribute("src"),
            complete: img.complete,
            width: img.naturalWidth,
          })),
        );
        log(route, viewport.name, "images-after-scroll", {
          fatal: imagesAfterScroll.some((img) => !img.complete || img.width === 0),
          message: `${imagesAfterScroll.filter((i) => i.complete && i.width > 0).length}/${imagesAfterScroll.length} loaded; missing: ${JSON.stringify(imagesAfterScroll.filter((i) => !i.complete || i.width === 0))}`,
        });

        const revealed = await page.evaluate(() => {
          const all = Array.from(document.querySelectorAll(".reveal"));
          const missing = all
            .filter((el) => !el.classList.contains("is-in"))
            .map((el) => ({
              cls: el.className,
              text: (el.textContent ?? "").trim().slice(0, 40),
              rect: (() => {
                const r = el.getBoundingClientRect();
                return [Math.round(r.top), Math.round(r.height)];
              })(),
            }));
          return { inView: all.length - missing.length, total: all.length, missing };
        });
        log(route, viewport.name, "reveals-after-scroll", {
          fatal: revealed.inView !== revealed.total,
          message: `${revealed.inView}/${revealed.total} — missing: ${JSON.stringify(revealed.missing ?? [])}`,
        });
        const interactions = await testInteractions(page, viewport);
        log(route, viewport.name, "interactions", { fatal: false, message: JSON.stringify(interactions) });
      } catch (error) {
        log(route, viewport.name, "navigation", { fatal: true, message: error.message });
      } finally {
        await page.close();
      }
    }
  }
  await closeBrowser(browser);
}

await main();

console.log("\n===== QA SUMMARY =====");
const byCheck = new Map();
for (const row of report) {
  if (!byCheck.has(row.check)) byCheck.set(row.check, []);
  byCheck.get(row.check).push(row);
}
for (const [check, rows] of byCheck) {
  const bad = rows.filter((r) => r.detail?.fatal);
  console.log(`\n${check}: ${bad.length ? "FAIL" : "ok"} (${rows.length} checks)`);
  if (bad.length) {
    for (const row of bad.slice(0, 8)) console.log(`  - ${row.route} @${row.viewport}: ${row.detail.message}`);
  }
}
console.log(`\n${failures.length} fatal findings`);
if (failures.length) {
  console.log("\n--- fatal ---");
  for (const f of failures) console.log(" •", f);
}
process.exitCode = failures.length ? 1 : 0;
