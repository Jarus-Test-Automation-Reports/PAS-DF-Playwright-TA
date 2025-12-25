import { Page, Locator, expect } from "@playwright/test";

export class Actions {
  constructor(private page: Page) {}

  // -----------------------------
  // Core helpers
  // -----------------------------
  private locator(selector: string): Locator {
    return this.page.locator(selector);
  }

  async waitForVisible(selector: string, timeout = 100000) {
    await this.locator(selector).waitFor({ state: "visible", timeout });
  }

  async waitForAttached(selector: string, timeout = 100000) {
    await this.locator(selector).waitFor({ state: "attached", timeout });
  }

  // -----------------------------
  // Click
  // -----------------------------
  async click(selector: string) {
    await this.waitForVisible(selector);
    await this.locator(selector).click();
  }

  // -----------------------------
  // Type / Fill
  // -----------------------------
  async type(selector: string, value: string) {
    await this.waitForVisible(selector);
    await this.locator(selector).fill("");
    await this.locator(selector).fill(value);
  }

  async append(selector: string, value: string) {
    await this.waitForVisible(selector);
    await this.locator(selector).type(value);
  }

  // -----------------------------
  // Select (native <select>)
  // -----------------------------
  async select(selector: string, value: string) {
    await this.waitForAttached(selector);
    await this.locator(selector).selectOption({ label: value });
  }

  // -----------------------------
  // Angular Material Select
  // -----------------------------
  async selectMatOption(
    matSelectSelector: string,
    optionText: string
  ) {
    // Open dropdown
    await this.click(matSelectSelector);

    // Select option from overlay
    const option = this.page.locator(
      `//mat-option//span[normalize-space(text())="${optionText}"]`
    );
   
    await option.waitFor({ state: "visible", timeout: 100000 });
    await option.click();
  }

  // -----------------------------
  // Checkbox / Radio
  // -----------------------------
  async check(selector: string) {
    await this.waitForVisible(selector);
    const el = this.locator(selector);
    if (!(await el.isChecked())) {
      await el.check();
    }
  }

  async uncheck(selector: string) {
    await this.waitForVisible(selector);
    const el = this.locator(selector);
    if (await el.isChecked()) {
      await el.uncheck();
    }
  }

  // -----------------------------
  // Get values / text
  // -----------------------------
  async getText(selector: string): Promise<string> {
    await this.waitForVisible(selector);
    return await this.locator(selector).innerText();
  }

  async getValue(selector: string): Promise<string> {
    await this.waitForVisible(selector);
    return await this.locator(selector).inputValue();
  }

  // -----------------------------
  // Assertions (optional but useful)
  // -----------------------------
  async expectText(selector: string, expected: string) {
    await this.waitForVisible(selector);
    await expect(this.locator(selector)).toHaveText(expected);
  }

  async expectValue(selector: string, expected: string) {
    await this.waitForVisible(selector);
    await expect(this.locator(selector)).toHaveValue(expected);
  }

  // -----------------------------
  // Utility
  // -----------------------------
  async isVisible(selector: string): Promise<boolean> {
    return await this.locator(selector).isVisible();
  }

  async scrollIntoView(selector: string) {
    await this.locator(selector).scrollIntoViewIfNeeded();
  }

  async pause(ms: number) {
    await this.page.waitForTimeout(ms);
  }// Generic text input
  async enterText(selector: string, value: string) {
    await this.type(selector, value);
  }
 
  // Generic dropdown select
  async selectDropdown(selector: string, value: string) {
    await this.click(selector); // open dropdown
    await this.click(`//mat-option//span[text()='${value}']`);
  }
 
  // Generic checkbox
  async clickCheckbox(selector: string, checked: boolean = true) {
    const isChecked = await this.page.isChecked(selector);
    if (isChecked !== checked) {
      await this.click(selector);
    }
  }
 
  // Generic radio button
  async selectRadio(groupSelector: string, value: 'Yes' | 'No') {
    await this.click(`${groupSelector}//mat-radio-button[@value='${value}']`);
  }
 
  // Generic date input
  async enterDate(selector: string, value: string) {
    await this.type(selector, value); // could extend to open datepicker if needed
  }
 
  // Generic button click
  async clickButton(selector: string) {
    await this.click(selector);
  }
}
