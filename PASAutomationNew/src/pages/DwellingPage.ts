import { Page } from "@playwright/test";
import { Actions } from "../utils/actions";
 
export class DwellingPage {
  actions: Actions;
 
  constructor(private page: Page) {
    this.actions = new Actions(page);
  }
 
  
 
  // ===== Specific fields mapped =====
 
  async selectLocation(address: string) {
    await this.actions.selectDropdown('//*[@id="addressId"]', address);
  }
 
  async toggleTerritoryOverride(checked: boolean) {
    await this.actions.clickCheckbox('//*[text()=" Territory Override"]', checked);
  }
 
  async selectProtectionClass(value: string) {
    await this.actions.selectDropdown('//*[@id="protectionClass"]', value);
  }
 
  async selectProtectionClassOverride(value: string) {
    await this.actions.selectDropdown('//*[@id="protectionClassOverride"]', value);
  }
 
  async enterMarketValue(value: string) {
    await this.actions.enterText('//input[@id="propertyValue"]', value);
  }
 
  async selectUsageType(value: string) {
    await this.actions.selectDropdown('//*[@id="usageType"]', value);
  }
 
  async selectConstructionType(value: string) {
    await this.actions.selectDropdown('//*[@id="constructionType"]', value);
  }
 
  async selectOccupancyType(value: string) {
    await this.actions.selectDropdown('//*[@id="occupancyType"]', value);
  }
 
  async selectResidenceType(value: string) {
    await this.actions.selectDropdown('//*[@id="residenceType"]', value);
  }
 
  async enterNumberOfWeeksRented(value: string) {
    await this.actions.enterText('//*[@data-code="NumberOfWeeksRented"]', value);
  }
 
  async enterYearBuilt(value: string) {
    await this.actions.enterText('//input[@id="yearBuilt"]', value);
  }
 
  async selectFoundationType(value: string) {
    await this.actions.selectDropdown('//*[@id="foundationType"]', value);
  }
 
  async selectDwellingUnderConstruction(value: string) {
    await this.actions.selectDropdown('//*[@data-code="HomeUnderConstruction"]', value);
  }
 
  async selectNumberOfFamilies(value: string) {
    await this.actions.selectDropdown('//*[@id="numberOfFamilies"]', value);
  }
 
  async enterNumberOfFamilyUnitsInFireDiv(value: string) {
    await this.actions.enterText('//*[@data-code="NumberOfFamilyUnitsInFireDiv"]', value);
  }
 
  async enterYearRoofReplaced(value: string) {
    await this.actions.enterDate('//input[@id="yearRoofReplaced"]', value);
  }
 
  async selectRoofMaterial(value: string) {
    await this.actions.selectDropdown('//*[@id="roofMaterialType"]', value);
  }
 
  async selectRoofMaterialDescription(value: string) {
    await this.actions.selectDropdown('//*[@data-code="RoofMaterialDescription"]', value);
  }
 
  async selectAnyLossesIn3Years(value: string) {
    await this.actions.selectDropdown('//*[@data-code="AnyLossesIn3Years"]', value);
  }
 
  async selectPrimaryHeatingType(value: string) {
    await this.actions.selectDropdown('//*[@id="primaryHeatingType"]', value);
  }
 
  async enterHeatingServiceLastDate(value: string) {
    await this.actions.enterDate('//*[@data-code="HeatingServiceLastDate"]', value);
  }
 
  async selectOilStorageTankLocation(value: string) {
    await this.actions.selectDropdown('//*[@data-code="OilStorageTankLocation"]', value);
  }
 
  async selectSupplementalHeatingSystem(value: 'Yes' | 'No') {
    await this.actions.selectRadio("//mat-radio-group[@data-code='SupplementalHeatingSystemInd']", value);
  }
 
  // Continue mapping other fields in the same pattern...
  // Example for radio buttons:
  async selectHeatingRenovation(value: 'Yes' | 'No') {
    await this.actions.selectRadio("//mat-radio-group[@data-code='HeatingRenovationInd']", value);
  }
 
  async enterHeatingRenovationYear(value: string) {
    await this.actions.enterText('//*[@data-code="HeatingRenovationYear"]', value);
  }
 
  async selectElectricalPanelType(value: string) {
    await this.actions.selectDropdown('//*[@data-code="ElectricalPanelType"]', value);
  }
 
  async selectWiringType(value: string) {
    await this.actions.selectDropdown('//*[@data-code="WiringType"]', value);
  }
 
  // Example for a button click
  async clickPropertyValuator() {
    await this.actions.clickButton('//span[normalize-space()="Property Valuator"]');
  }
async enterDwellingLimit(value: string) {
  await this.actions.enterText("//*[contains(@data-attr-id,'COVA')]//input[@id='limit1']", value);
}
 
// Coverage C Personal Property
async selectCoverageCPersonalProperty(value: 'Yes' | 'No') {
  await this.actions.selectRadio("//*[contains(@data-attr-id,'COVC')]", value);
}
 
async enterCoverageCPersonalPropertyLimit(value: string) {
  await this.actions.enterText("//*[contains(@data-attr-id,'COVC')]//input[@id='limit1']", value);
}
 
// Coverage D Fair Rental Value
async selectCoverageDFairRentalValue(value: 'Yes' | 'No') {
  await this.actions.selectRadio("//*[contains(@data-attr-id,'COVD')]", value);
}
 
async enterFairRentalValueLimit(value: string) {
  await this.actions.enterText("//*[contains(@data-attr-id,'COVD')]//input[@id='limit1']", value);
}
 
// Coverage E Additional Living Expense
async selectCoverageEAdditionalLivingExpense(value: 'Yes' | 'No') {
  await this.actions.selectRadio("//*[contains(@data-attr-id,'COVE')]", value);
}
 
async enterAdditionalLivingExpenseLimit(value: string) {
  await this.actions.enterText("//*[contains(@data-attr-id,'COVE')]//input[@id='limit1']", value);
}

}