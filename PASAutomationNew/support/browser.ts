import { chromium, Browser, Page } from "@playwright/test";

export class CustomWorld {
  browser!: Browser;
  page!: Page;

  async init() {
    if (!this.browser) {
      this.browser = await chromium.launch({ headless: false });
      const context = await this.browser.newContext();
      this.page = await context.newPage();
    }
  }
}
