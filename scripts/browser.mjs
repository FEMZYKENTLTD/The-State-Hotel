import puppeteer from "puppeteer-core";
import chromium from "@sparticuz/chromium";

export async function launchBrowser() {
  // The Linux build of @sparticuz/chromium needs the Amazon Linux 2023
  // shared libraries (extracted from the package's al2023 archive).
  process.env.LD_LIBRARY_PATH = "/tmp/al2023/lib";
  const executablePath = await chromium.executablePath();
  const browser = await puppeteer.launch({
    executablePath,
    headless: true,
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
      "--font-render-hinting=none",
      "--disable-lcd-text",
    ],
  });
  return browser;
}

export async function newPage(browser, { width, height, deviceScaleFactor = 1 } = {}) {
  const page = await browser.newPage();
  if (width && height) {
    await page.setViewport({ width, height, deviceScaleFactor });
  }
  page.on("console", (message) => {
    if (message.type() === "error") {
      page.__consoleErrors = [...(page.__consoleErrors ?? []), message.text()];
    }
  });
  page.on("pageerror", (error) => {
    page.__pageErrors = [...(page.__pageErrors ?? []), error.message];
  });
  page.on("requestfailed", (request) => {
    page.__failedRequests = [...(page.__failedRequests ?? []), `${request.method()} ${request.url()} :: ${request.failure()?.errorText}`];
  });
  page.on("response", (response) => {
    if (response.status() >= 400) {
      page.__badResponses = [...(page.__badResponses ?? []), `${response.status()} ${response.url()}`];
    }
  });
  return page;
}

export async function closeBrowser(browser) {
  await browser.close();
}
