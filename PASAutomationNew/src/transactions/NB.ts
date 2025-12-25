import { test } from "@playwright/test";
import { GeneralInfoPage } from "../pages/GeneralInfoPage";
import data from "../testdata/data.json";
 

import { Actions } from "../utils/actions";
//private url= data.logins[0].url;
test("General Info Page flow", async ({ page }) => {
  const generalInfoPage = new GeneralInfoPage(page);

// Navigate to application
await generalInfoPage.navigateToApplication(data.logins[0].url);

// Fill Agency
await generalInfoPage.enterAgencycode(data.logins[0].Agency);

// Select Producer
await generalInfoPage.selectProducer(); 

await generalInfoPage.selectBookOfBusiness();

// Select Risk State
await generalInfoPage.selectRiskState(data.logins[0].riskStateC);

// Enter First Name
await generalInfoPage.enterFirstName(data.logins[0].firstName);

await generalInfoPage.enterLastName(data.logins[0].lastName);
await page.waitForTimeout(100000);
});