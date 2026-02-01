import { Animal } from '../configuration/enums';
import { test } from '../configuration/test-fixtures';
import { Tab } from '../configuration/enums';

test('Validate search term on result list page @High', async ({ navigator }) => {
  await (await (await (await 
    navigator.load())
              .enterSearchTerm(Animal.DOG))
              .clickSearch())
              .validateSearchTerm();
});

test('Validate default active tab on result list page @Low', async ({ navigator }) => {
  await (await (await (await 
    navigator.load())
              .enterSearchTerm(Animal.TIGER))
              .clickSearch())
              .validateActiveTab(Tab.ALL);
});
