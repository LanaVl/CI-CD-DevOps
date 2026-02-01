import { test as base } from '@playwright/test';
import { Navigator } from '../pages/navigator-page';

type Pages = {
  navigator: Navigator;
};

export const test = base.extend<Pages>({
  navigator: async ({ page }, use) => {
    const navigator = new Navigator(page);
    await use(navigator);
  }
})
