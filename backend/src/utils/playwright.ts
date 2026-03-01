import { chromium, Browser, Page } from "playwright";

let browser: Browser | null = null;
let page: Page | null = null;

export const initBrowser = async () => {
  browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  page = await context.newPage();
};

export const getPage = () => {
  if (!page) throw new Error("Browser not initialized");
  return page;
};

export const closeBrowser = async () => {
  if (browser) await browser.close();
};
