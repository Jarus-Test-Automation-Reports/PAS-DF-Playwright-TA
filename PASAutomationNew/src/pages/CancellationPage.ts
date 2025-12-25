import { Page } from "@playwright/test";
import { Actions } from "../utils/actions"; 

export class CancellationPage {
  actions: Actions;

  constructor(private page: Page) {
    this.actions = new Actions(page);
  }

  // Cancellation Effective Date (Date input)
  async enterCancellationEffectiveDate(value: string) {
    await this.actions.type('//*[@id="TransactionEffectiveDate"]', value);  // Select date from the calendar
  }

  // Requestor (Dropdown select)
  async selectRequestor(value: string) {
    await this.actions.click('//*[@id="Requestor"]');  // Open the dropdown
    await this.actions.click("//mat-option//span[text()='${value}']");  // Select the value
  }

  // Cancellation Reason (Dropdown select)
  async selectCancellationReason(value: string) {
    await this.actions.click('//*[@id="CancellationReason"]');  // Open the dropdown
    await this.actions.click("//mat-option//span[text()='${value}']");  // Select the value
  }

  // Cancel button click
  async clickCancel() {
    await this.actions.click('//*[text()="Cancel"]');  // Click Cancel button
  }

  // Next button click
  async clickNext() {
    await this.actions.click('//*[text()="Next"]');  // Click Next button
  }
}
