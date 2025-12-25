import { test,expect, Page } from "@playwright/test";
import { Actions } from "../utils/actions";
import data from "../testdata/data.json";

// XPATH locators
const agency = "//*[@id='Agency']";
const agencyoption = "//mat-option[@role='option'][1]";
const producer = "//*[@id='Producer']";
const productoroption = "//*[text()=' Amanda Sue Grove ']";
const bob = "//*[@id='BookofBusiness']";

const firstoption = "//mat-option[@role='option'][1]";
const secondoption = "//*[text()=' (1589), Enders Ins Assoc-Test ']";
const riskstate = "//*[@id='RiskState']";
const riskStateOption = "//*[text()=' PA ']";
const company = "//*[@id='Company']";
const firstname = "//input[@id='ApplicantFirstName']";
const lastname = "//input[@id='InsuredLastName']";

// export class GeneralInfoPage {
//   actions: Actions;

 export default function createTests() {
//   test.describe("NewQuote", () => {
//     let page: Page;

//     test.beforeAll(async ({ browser }) => {
//       page = await browser.newPage();
//     });

    test("01-NewQuote", async ({page}) => {
      await page.goto("https://plpas-test.pnat.com/transaction/-1");

      //constructor(private page: Page) {
        var actions = new Actions(page);
        

      for (const NewQuotedata1 of data.logins) {
        var execute = NewQuotedata1.execute;

        if (execute === true) {
          await actions.type(agency, NewQuotedata1.Agency);
          //await page.locator(agency).isVisible();
          //await page.locator(agency).fill(NewQuotedata1.Agency);
        }
      }
    });
 }
