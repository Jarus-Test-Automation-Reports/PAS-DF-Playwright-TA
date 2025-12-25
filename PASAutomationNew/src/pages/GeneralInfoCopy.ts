import { Page } from "@playwright/test";
import { Actions } from "../utils/actions";

export class GeneralInfoPage {
  actions: Actions;
 
 

  // XPATH locators
  private agency="//*[@id='Agency']";
  private agencyoption="//mat-option[@role='option'][1]";
  private producer="//*[@id='Producer']";
  private productoroption="//*[text()=' Amanda Sue Grove ']";
  private bob="//*[@id='BookofBusiness']";

  private firstoption="//mat-option[@role='option'][1]";
  private secondoption="//*[text()=' (1589), Enders Ins Assoc-Test ']";
  private riskstate="//*[@id='RiskState']";
  private riskStateOption="//*[text()=' PA ']";
  private company="//*[@id='Company']";
  private firstname="//input[@id='ApplicantFirstName']";
  private lastname="//input[@id='InsuredLastName']";
  constructor(private page: Page) {
    this.actions = new Actions(page);
  }
   async navigateToApplication(url: string) {
    await this.page.goto(url);
  }
  async enterAgencycode(Agencycode: string) {
    await this.actions.isVisible(this.agency);
    await this.actions.click(this.agency);
    await this.actions.type(this.agency, Agencycode);
    await this.actions.click(this.agencyoption);
  }
  async selectProducer() 
  { await this.actions.isVisible(this.producer);
    await this.actions.click(this.producer);

    await this.actions.click(this.productoroption);
    //await this.actions.waitForVisible(this.producer);
  }
  
  async selectBookOfBusiness( ) {
    await this.actions.isVisible(this.bob);
    await this.actions.click(this.bob);
    await this.actions.click(this.secondoption);
  }

  async selectRiskState(riskstatec: string) {
    await this.actions.isVisible(this.riskstate);
    await this.actions.click(this.riskstate);
  await this.actions.isVisible(this.riskStateOption);
    await this.actions.click(this.riskStateOption);
   
  }
  async isCompanyvisible() {
    await this.actions.isVisible(this.company);
  }
  async enterFirstName(firstnamevalue: string) {
    await this.actions.isVisible(this.firstname);
    await this.actions.type(this.firstname,firstnamevalue);
  }
  async enterLastName(lastnamevalue: string) {
    await this.actions.isVisible(this.lastname);
    await this.actions.type(this.lastname,lastnamevalue);
  }
}
