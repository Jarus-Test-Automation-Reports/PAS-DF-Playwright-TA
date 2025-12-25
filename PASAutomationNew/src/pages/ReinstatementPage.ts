import { Page } from "@playwright/test";
import { Actions } from "../utils/actions"; // Assuming you have an Actions class to handle common actions like click, type, etc.

export class ReinstatementPage {
  actions: Actions;

  constructor(private page: Page) {
    this.actions = new Actions(page);
  }

  // Requestor (Dropdown select)
  async selectRequestor(value: string) {
    await this.actions.click('//*[@id="Requestor"]');  // Open the dropdown
    await this.actions.click(`//mat-option//span[text()='${value}']`);  // Select the value
  }

  // Reinstatement Reason (Textbox input)
  async enterReinstatementReason(value: string) {
    await this.actions.type('//*[@id="RewriteReason"]', value);  // Enter the reinstatement reason in the textbox
  }// Cancel button click
  async clickCancel() {
    await this.actions.click('//*[text()="Cancel"]');  // Click Cancel button
  }

  // Next button click
  async clickNext() {
    await this.actions.click('//*[text()="Next"]');  // Click Next button
  }
}
