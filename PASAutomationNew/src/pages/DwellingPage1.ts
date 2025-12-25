import { Page } from "@playwright/test";
import { Actions } from "../utils/actions";
 
export class DwellingPage {
  actions: Actions;
 
  constructor(private page: Page) {
    this.actions = new Actions(page);
  }
  
  
//NARESH 
  async selectLocation(address: string) {
    await this.actions.selectMatOption('//*[@id="addressId"]', address);
  }
 
  async toggleTerritoryOverride() {
    await this.actions.check('//*[text()=" Territory Override"]');
  }
 
  async selectProtectionClass(value: string) {
    await this.actions.selectMatOption('//*[@id="protectionClass"]', value);
  }
 
  async selectProtectionClassOverride(value: string) {
    await this.actions.selectMatOption('//*[@id="protectionClassOverride"]', value);
  }
 
  async enterMarketValue(value: string) {
    await this.actions.type('//input[@id="propertyValue"]', value);
  }
 
  async selectUsageType(value: string) {
    await this.actions.selectMatOption('//*[@id="usageType"]', value);
  }
 
  async selectConstructionType(value: string) {
    await this.actions.selectMatOption('//*[@id="constructionType"]', value);
  }
 
  async selectOccupancyType(value: string) {
    await this.actions.selectMatOption('//*[@id="occupancyType"]', value);
  }
 
  async selectResidenceType(value: string) {
    await this.actions.selectMatOption('//*[@id="residenceType"]', value);
  }
 
  async enterNumberOfWeeksRented(value: string) {
    await this.actions.type('//*[@data-code="NumberOfWeeksRented"]', value);
  }
 
  async enterYearBuilt(value: string) {
    await this.actions.type('//input[@id="yearBuilt"]', value);
  }
 
  async selectFoundationType(value: string) {
    await this.actions.selectMatOption('//*[@id="foundationType"]', value);
  }
 
  async selectDwellingUnderConstruction(value: string) {
    await this.actions.selectMatOption('//*[@data-code="HomeUnderConstruction"]', value);
  }
 
  async selectNumberOfFamilies(value: string) {
    await this.actions.selectMatOption('//*[@id="numberOfFamilies"]', value);
  }
 
  async enterNumberOfFamilyUnitsInFireDiv(value: string) {
    await this.actions.type('//*[@data-code="NumberOfFamilyUnitsInFireDiv"]', value);
  }
 
  async enterYearRoofReplaced(value: string) {
    await this.actions.type('//input[@id="yearRoofReplaced"]', value);
  }
 
  async selectRoofMaterial(value: string) {
    await this.actions.selectMatOption('//*[@id="roofMaterialType"]', value);
  }
 
  async selectRoofMaterialDescription(value: string) {
    await this.actions.selectMatOption('//*[@data-code="RoofMaterialDescription"]', value);
  }
 
  async selectAnyLossesIn3Years(value: string) {
    await this.actions.selectMatOption('//*[@data-code="AnyLossesIn3Years"]', value);
  }
 //LEELA
  async selectPrimaryHeatingType(value: string) {
    await this.actions.selectMatOption('//*[@id="primaryHeatingType"]', value);
  }
 
  async enterHeatingServiceLastDate(value: string) {
    await this.actions.type('//*[@data-code="HeatingServiceLastDate"]', value);
  }
 
  async selectOilStorageTankLocation(value: string) {
    await this.actions.selectMatOption('//*[@data-code="OilStorageTankLocation"]', value);
  }
 
  async selectSupplementalHeatingSystem(value: 'Yes' | 'No') {
    await this.actions.selectMatOption("//mat-radio-group[@data-code='SupplementalHeatingSystemInd']", value);
  }
 

  async selectHeatingRenovation(value: 'Yes' | 'No') {
    await this.actions.selectMatOption("//mat-radio-group[@data-code='HeatingRenovationInd']", value);
  }
 
  async enterHeatingRenovationYear(value: string) {
    await this.actions.type('//*[@data-code="HeatingRenovationYear"]', value);
  }
 
  async selectElectricalPanelType(value: string) {
    await this.actions.selectMatOption('//*[@data-code="ElectricalPanelType"]', value);
  }
 
  async selectWiringType(value: string) {
    await this.actions.selectMatOption('//*[@data-code="WiringType"]', value);
  }
 
  // Example for a button click
  async clickPropertyValuator() {
    await this.actions.click('//span[normalize-space()="Property Valuator"]');
  }
async enterDwellingLimit(value: string) {
  await this.actions.type("//*[contains(@data-attr-id,'COVA')]//input[@id='limit1']", value);
}
 
// Coverage C Personal Property
async selectCoverageCPersonalProperty(value: 'Yes' | 'No') {
  await this.actions.selectMatOption("//*[contains(@data-attr-id,'COVC')]", value);
}
 
async enterCoverageCPersonalPropertyLimit(value: string) {
  await this.actions.type("//*[contains(@data-attr-id,'COVC')]//input[@id='limit1']", value);
}
 
// Coverage D Fair Rental Value
async selectCoverageDFairRentalValue(value: 'Yes' | 'No') {
  await this.actions.selectMatOption("//*[contains(@data-attr-id,'COVD')]", value);
}
 
async enterFairRentalValueLimit(value: string) {
  await this.actions.type("//*[contains(@data-attr-id,'COVD')]//input[@id='limit1']", value);
}
 
// Coverage E Additional Living Expense
async selectCoverageEAdditionalLivingExpense(value: 'Yes' | 'No') {
  await this.actions.selectMatOption("//*[contains(@data-attr-id,'COVE')]", value);
}
 
async enterAdditionalLivingExpenseLimit(value: string) {
  await this.actions.type("//*[contains(@data-attr-id,'COVE')]//input[@id='limit1']", value);
}

//Kishore
async selectExtendedCoverageYes(value: 'Yes' | 'No') {
  await this.selectRadio("//*[contains(@data-attr-id,'EC')]//label[text()='Yes']", value);
}

async selectExtendedCoverageNo(value: 'Yes' | 'No') {
  await this.selectRadio("//*[contains(@data-attr-id,'EC')]//label[text()='No']", value);
}

async selectIAAYes(value: 'Yes' | 'No') {
  await this.selectRadio("//*[contains(@data-attr-id,'BAA')]//label[text()='Yes']", value);
}

async selectIAALimit(value: string) {
  await this.enterText("//app-dynamic-form-item[@data-attr-id=\"product['DWE'].riskItems['Dwelling'].coverages['BAA'].limit1\"]", value);
}

async selectIAANo(value: 'Yes' | 'No') {
  await this.selectRadio("//*[contains(@data-attr-id,'BAA')]//label[text()='No']", value);
}

async selectLossAssessmentYes(value: 'Yes' | 'No') {
  await this.selectRadio("//*[contains(@data-attr-id,'LAC')]//label[text()='Yes']", value);
}

async selectLossAssessmentLimit(value: string) {
  await this.enterText("//app-dynamic-form-item[@data-attr-id=\"product['DWE'].riskItems['Dwelling'].coverages['LAC'].limit1\"]", value);
}

async selectLossAssessmentNo(value: 'Yes' | 'No') {
  await this.selectRadio("//*[contains(@data-attr-id,'LAC')]//label[text()='No']", value);
}

async selectOrdinanceOrLawYes(value: 'Yes' | 'No') {
  await this.selectRadio("//*[contains(@data-attr-id,'BOLAW')]//label[text()='Yes']", value);
}

async selectOrdinanceOrLawAmount(value: string) {
  await this.selectDropdown("//app-dynamic-form-item[@data-attr-id=\"product['DWE'].riskItems['Dwelling'].coverages['BOLAW'].limit1\"]", value);
}

async selectOrdinanceOrLawNo(value: 'Yes' | 'No') {
  await this.selectRadio("//*[contains(@data-attr-id,'BOLAW')]//label[text()='No']", value);
}

async selectWaterBackupYes(value: string) {
  await this.selectRadio("//*[contains(@data-attr-id,'SEWER')]//label[text()='Yes']", value);
}

async selectWaterBackupLimit(value: string) {
  await this.selectDropdown("//app-dynamic-form-item[@data-attr-id=\"product['DWE'].riskItems['Dwelling'].coverages['SEWER'].limit1\"]", value);
}

async selectWaterBackupNo(value: 'Yes' | 'No') {
  await this.selectRadio("//*[contains(@data-attr-id,'SEWER')]//label[text()='No']", value);
}

async selectACVSettlementYes(value: 'Yes' | 'No') {
  await this.selectRadio("//*[contains(@data-attr-id,'ACVRS')]//label[text()='Yes']", value);
}

async selectACVSettlementNo(value: 'Yes' | 'No') {
  await this.selectRadio("//*[contains(@data-attr-id,'ACVRS')]//label[text()='No']", value);
}

async selectBusinessPursuitsYes(value: 'Yes' | 'No') {
  await this.selectRadio("//*[contains(@data-attr-id,'BUS')]//label[text()='Yes']", value);
}


async enterNumberOfClericalOfficeEmployees(value: string) {
  await this.enterText("//*[@data-code='NumberOfClericalEmployees']", value);
}

async enterNumberOfSalesmenIncludingWork(value: string) {
  await this.enterText("//*[@data-code='NumberOfSalesmenIncludingWork']", value);
}

async enterNumberOfSalesmenExcludingWork(value: string) {
  await this.enterText("//*[@data-code='NumberOfSalesmenExcludingWork']", value);
}

async selectBusinessPursuitsNo(value: 'Yes' | 'No') {
  await this.selectRadio(
    "//*[contains(@data-attr-id,'BUS')]//label[text()='No']",
    value
  );
}


async selectEarthquakeCoverageYes(value: 'Yes' | 'No') {
  await this.selectRadio("//*[contains(@data-attr-id,'ERQK')]//label[text()='Yes']", value);
}

async selectEarthquakeCoverageDeductiblePercentage(value: string) {
  await this.selectDropdown( "//app-dynamic-form-item[@data-attr-id=\"product['DWE'].riskItems['Dwelling'].coverages['EARTH'].limit1\"]", value);
}

async selectEarthquakeCoverageNo(value: 'Yes' | 'No') {
  await this.selectRadio("//*[contains(@data-attr-id,'ERQK')]//label[text()='No']", value);
}

async selectTreesShrubsPlantsYes(value: 'Yes' | 'No') {
  await this.selectRadio("//*[contains(@data-attr-id,'TSP')]//label[text()='Yes']", value);
}

async selectTreesShrubsPlantsLimit(value: 'Yes' | 'No') {
  await this.enterText("//app-dynamic-form-item[@data-attr-id=\"product['DWE'].riskItems['Dwelling'].coverages['TSP'].limit1\"]", value);
}

async selectTreesShrubsPlantsNo(value: string) {
  await this.selectRadio("//*[contains(@data-attr-id,'TSP')]//label[text()='No']", value);
}

async selectWindstormHailYes(value: string) {
  await this.selectDropdown("//*[contains(@data-attr-id,'WH')]//label[text()='Yes']", value);
}

async selectWindstormHailLimit(value: string) {
  await this.selectDropdown("//app-dynamic-form-item[@data-attr-id=\"product['DWE'].riskItems['Dwelling'].coverages['WH'].limit3\"]", value
  );
}

async selectWindstormHailNo(value: string) {
  await this.selectDropdown("//*[contains(@data-attr-id,'WH')]//label[text()='No']", value);
}

async selectVMMYes(value: 'Yes' | 'No') {
  await this.selectRadio("//*[contains(@data-attr-id,'VMM')]//label[text()='Yes']", value);
}

async selectVMMNo(value: 'Yes' | 'No') {
  await this.selectRadio("//*[contains(@data-attr-id,'VMM')]//label[text()='No']", value);
}

async selectTheftCoverageYes(value: 'Yes' | 'No') {
  await this.selectRadio(
    "//*[contains(@data-attr-id,'THEFT')]//label[text()='Yes']", value);
}

async selectOnPremisesCoverage(value: string) {
  await this.enterText("//app-dynamic-form-item[@data-attr-id=\"product['DWE'].riskItems['Dwelling'].coverages['THEFT'].limit1\"]", value);
}

async selectOffPremisesCoverage(value: string) {
  await this.enterText("//app-dynamic-form-item[@data-attr-id=\"product['DWE'].riskItems['Dwelling'].coverages['THEFT'].limit2\"]", value);
}

async selectTheftDeductible(value: string) {
  await this.enterText("//*[contains(@data-attr-id,'THEFT')]//label[text()='Yes']", value);
}

async selectTheftCoverageNo(value: 'Yes' | 'No') {
  await this.selectRadio("//*[contains(@data-attr-id,'THEFT')]//label[text()='No']", value);
}

async selectSinkholeCoverageYes(value: 'Yes' | 'No') {
  await this.selectRadio("//*[contains(@data-attr-id,'SINK')]//label[text()='Yes']", value);
}

async selectSinkholeCoverageNo(value: 'Yes' | 'No') {
  await this.selectRadio("//*[contains(@data-attr-id,'SINK')]//label[text()='No']", value);
}


async selectPermittedIncidentalOccupancyYes(value: 'Yes' | 'No') {
  await this.selectRadio("//*[contains(@data-attr-id,'PIOCC')]//label[text()='Yes']", value);
}

async selectPermittedIncidentalOccupancyNo(value: 'Yes' | 'No') {
  await this.selectRadio("//*[contains(@data-attr-id,'PIOCC')]//label[text()='No']", value);
}

async selectPermittedIncidentalOccupancyCoverageLimit(value: string) {
  await this.enterText("//app-dynamic-form-item[@data-attr-id=\"product['DWE'].riskItems['Dwelling'].coverages['PIOCC'].limit1\"]", value);
}

async selectBusinessDescriptionOther(value: string) {
  await this.enterText("//*[@data-code='BusinessDescription']", value);
}

async selectTypeOfOccupancyHomeDayCare(value: string) {
  await this.selectDropdown("//span[text()='Home Day Care']", value);
}

async selectNumberOfChildren(value: string) {
  await this.enterText("//*[@data-code='NumberOfChildren']", value);
}

async selectBusinessDescriptionOrIncreasedOtherStructureCoverageNo(value: string) {
  await this.enterText("//*[contains(@data-attr-id,'OS')]//label[text()='No']", value);
}

async selectLiabilityCoverageYes(value: 'Yes' | 'No') {
  await this.selectRadio("//*[contains(@data-attr-id,'LEAD')]//label[text()='Yes']", value);
}

async selectLiabilityCoverageNo(value: 'Yes' | 'No') {
  await this.selectRadio("//*[contains(@data-attr-id,'LEAD')]//label[text()='No']", value);
}

async selectIncreasedOtherStructureCoverageYes(value: 'Yes' | 'No') {
  await this.selectRadio("//*[contains(@data-attr-id,'OS')]//label[text()='Yes']",value);
}

async clickAddEditCoverage() {
  await this.clickButton("//*[contains(@class,'mat-button-bordered mat-btn-sm mr-1')]");
}

async selectOtherStructureLimit(value: string) {
  await this.enterText("//app-dynamic-form-item[@data-attr-id=\"undefined.coverages['OSITEM'].limit1\"]", value);
}

async selectNatureOfStructure(value: string) {
  await this.selectDropdown("//*[@data-code='OSNatureofStructure']", value);
}

async enterOtherStructureDescription(value: string) {
  await this.enterText("//*[@data-code='OSDescriptionofOtherStructure']", value);
}

async selectOtherStructureConstruction(value: string) {
  await this.selectDropdown("//*[@data-code='OSConstruction']", value);
}

async selectNumberOfFamiliesIOS(value: string) {
  await this.enterText("//*[@data-code='OSNumberOfFamilies']", value);
}

async selectNatureoftheStructure(value: string) {
  await this.selectDropdown("//*[@data-code='OSNatureofStructure']", value);
}

async selectDescriptionOfOtherStructure(value: string) {
  await this.enterText("//*[@data-code='OSIncidentalOccupanciesDescription']", value);
}

async selectStructueIncludeIncidentalOccupanciesYes(value: string) {
  await this.selectDropdown("//*[contains(@data-attr-id,'OSITEM')]//label[text()='Yes']", value);
}

async selectStructueIncludeIncidentalOccupanciesNo(value: string) {
  await this.selectDropdown("//*[contains(@data-attr-id,'OSITEM')]//label[text()='No']", value);
}

async selectIncreasedOtherStructureCoverageNo(value: 'Yes' | 'No') {
  await this.selectRadio("//*[contains(@data-attr-id,'OSITEM')]//label[text()='No']",value);
}

async selectTwoThirdsVacancyClauseYes(value: 'Yes' | 'No') {
  await this.selectRadio(
    "//*[contains(@data-attr-id,'VACCL')]//label[text()='Yes']", value);
}

async enterVacancyExtensionStartDate(value: string) {
  await this.enterDate(
    "//*[contains(@data-attr-id,'VACEXT')]//input[@data-code='StartDate']", value);
}

async enterVacancyExtensionEndDate(value: string) {
  await this.enterDate(
    "//*[contains(@data-attr-id,'VACEXT')]//input[@data-code='EndDate']", value);
}

async selectVacancyOrUnoccupancyExtensionYes(value: 'Yes' | 'No') {
  await this.selectRadio(
    "//*[contains(@data-attr-id,'VACEXT')]//label[text()='Yes']", value);
}

async selectVacancyOrUnoccupancyExtensionNo(value: 'Yes' | 'No') {
  await this.selectRadio(
    "//*[contains(@data-attr-id,'VACEXT')]//label[text()='No']", value);
}

async selectTypeOfExtensionRequested(value: string) {
  await this.enterText(
    "//*[@data-code='TypeofExtension']", value);
  }

async enterExtensionRequestedStartDate(value: string) {
  await this.enterDate(
    "//*[contains(@data-attr-id,'VACEXT')]//input[@data-code='StartDate']", value);
}

async enterExtensionRequestedEndDate(value: string) {
  await this.enterDate(
    "//*[contains(@data-attr-id,'VACEXT')]//input[@data-code='EndDate']", value);
}

async selectTwoThirdsVacancyClauseNo(value: 'Yes' | 'No') {
  await this.selectRadio(
    "//*[contains(@data-attr-id,'VACCL')]//label[text()='No']", value);
}

async selectWorkersCompensationYes(value: 'Yes' | 'No') {
  await this.selectRadio(
    "//*[contains(@data-attr-id,'WC')]//label[text()='No']", value);
}

async selectWorkersCompensationNo(value: 'Yes' | 'No') {
  await this.selectRadio(
    "//*[contains(@data-attr-id,'WC')]//label[text()='No']", value);
}

async selectWorkersCompensationLimit(value: string) {
  await this.selectDropdown(
    "//*[contains(@data-attr-id,'WC')]//*[@id='limit1']",
    value
  );
}

async selectEmployeesForClassificationYes(value: 'Yes' | 'No'){
  await this.selectRadio(
    "//*[@data-code='FTOutservantsPrivResInd']//input[@value='Yes']",
    value
  );
}

async selectEmployeesForClassificationNo(value: 'Yes' | 'No') {
  await this.selectRadio(
    "//*[@data-code='FTOutservantsPrivResInd']//input[@value='No']",
    value
  );
}

async enterNumberOfEmployeesForClassification(value: string) {
  await this.enterText(
    "//*[@data-code='NumberOfEmpFTOutservantPrivRes']",
    value
  );
}

async selectFulltimeInservantsYes(value: 'Yes' | 'No') {
  await this.selectRadio(
    "//*[@data-code='FTInservantPrivResEstInd']//input[@value='Yes']",
    value
  );
}

async selectFulltimeInservantsNo(value: 'Yes' | 'No'){
  await this.selectRadio(
    "//*[@data-code='FTInservantPrivResEstInd']//input[@value='No']",
    value
  );
}

async selectFulltimeOutservantsYes(value: 'Yes' | 'No'){
  await this.selectRadio(
    "//*[@data-code='FTOutservantPrivEstInd']//label[text()='Yes']",
    value
  );
}

async selectFulltimeOutservantsNo(value: 'Yes' | 'No'){
  await this.selectRadio(
    "//*[@data-code='FTOutservantPrivEstInd']//label[text()='No']",
    value
  );
}

}