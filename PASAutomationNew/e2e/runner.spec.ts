
 import { test } from "@playwright/test";
import { GeneralInfoPage } from "../src/pages/GeneralInfoPage";
import data from "../src/testdata/data.json";
 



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
await generalInfoPage.selectRiskState("PA");

// Enter First Name
await generalInfoPage.enterFirstName("lilla");
});

