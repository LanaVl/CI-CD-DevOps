import { Page, Locator } from '@playwright/test';
import { EnvironmentValues } from '../configuration/environment-values';
import { HomePage } from './home-page';
import { ResultPage } from './result-page';
import * as fs from 'fs';

export class Navigator {
  // Page properties
  readonly homePage: HomePage;
  readonly resultPage: ResultPage;
  // Configuration property
  appCfg = JSON.parse(fs.readFileSync('./configuration/app-config.json', 'utf-8'));
  // Delay properties
  extraShortDelay: number = 1000;
  shortDelay: number = 5000;
  normalDelay: number = 10000;
  longDelay: number = 30000;
  extraLongDelay: number = 60000;

  constructor(private readonly page: Page) {
    // Pages initialization
    this.homePage = new HomePage(page, this);
    this.resultPage = new ResultPage(page, this);
  }

  /**
   * Navigates to a specified URL or the default URL, loading the associated web page.
   *
   * @param url - The URL to navigate to (optional). If not provided, the default URL from configuration settings is used.
   * @returns A promise that resolves to an instance of the HomePage class, representing the loaded page.
   */
  async load(url: string = EnvironmentValues.cfg.url): Promise<HomePage> {
    await this.page.goto(url);
    return this.homePage;
  }
}
