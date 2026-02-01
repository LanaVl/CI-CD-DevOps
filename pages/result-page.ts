import { Page, Locator, expect } from '@playwright/test';
import { Navigator } from './navigator-page';
import { Tab } from '../configuration/enums';

export class ResultPage {
  // Locator properties
  private readonly searchInput: Locator;
  private readonly activeTab: Locator;

  constructor(private readonly page: Page, private readonly navigator: Navigator) {
    this.searchInput = page.locator('#search_form_input');
    this.activeTab = page.locator('div#duckbar a[class*="is-active"]');
  }

  /**
   * Validates that the actual search term matches the expected search term.
   * 
   * @param expectedSearchTerm - The expected search term. If not provided, the cfg.temp.searchTerm value from configuration settings is used.
   * @returns A Promise resolving to the current instance of the page.
   */
  async validateSearchTerm(expectedSearchTerm: string = this.navigator.appCfg.temp.searchTerm): Promise<this> {
    const actualSearchTerm = await this.searchInput.inputValue();
    expect(actualSearchTerm).toBe(expectedSearchTerm);

    return this;
  }

  /**
   * Validates that the active tab matches the expected tab.
   *
   * @param expectedActiveTab - The expected active tab.
   * @returns A Promise resolving to the current instance of the page.
   */
  async validateActiveTab(expectedActiveTab: Tab): Promise<this> {
    const actualActiveTab = await this.activeTab.textContent();
    expect(actualActiveTab).toBe(expectedActiveTab);
    return this;
  }
}
