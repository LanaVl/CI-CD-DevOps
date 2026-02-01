import { Page, Locator } from '@playwright/test';
import { Navigator } from './navigator-page';
import { ResultPage } from './result-page';
import { Animal } from '../configuration/enums';

export class HomePage {
  // Locator properties
  private readonly searchInput: Locator;
  private readonly searchBtn: Locator;

  constructor(private readonly page: Page, private readonly navigator: Navigator) {
    this.searchInput = page.locator('#searchbox_input');
    this.searchBtn = page.getByLabel('Search', { exact: true });
  }

  /**
   * Enters a search term into the search input field, initiating a search.
   *
   * @param searchTerm - The search term to be entered into the search input field.
   * @returns A Promise resolving to the current instance of the page.
   */
  async enterSearchTerm(searchTerm: Animal): Promise<this> {
    await this.searchInput.fill(searchTerm);
    // Store the search term in app-config.json for possible validations later on.
    this.navigator.appCfg.temp.searchTerm = searchTerm;
    return this;
  }

  /**
   * Clicks the search button, initiating a search and navigating to the result page.
   *
   * @returns A Promise resolving to an instance of the result page class, representing the loaded page.
   */
  async clickSearch(): Promise<ResultPage> {
    await this.searchBtn.click();
    return this.navigator.resultPage;
  }
}
