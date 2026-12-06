import { test, expect } from '@playwright/test';
import { CheckboxesPage } from '../src/pages/CheckboxesPage';
import { DropdownPage } from '../src/pages/DropdownPage';
import { DynamicLoadingPage } from '../src/pages/DynamicLoadingPage';

test.describe('Widgets', () => {
  test('checkboxes can be toggled', async ({ page }) => {
    const checkboxesPage = new CheckboxesPage(page);
    await checkboxesPage.open();

    await expect(checkboxesPage.checkbox(0)).not.toBeChecked();
    await expect(checkboxesPage.checkbox(1)).toBeChecked();

    await checkboxesPage.checkbox(0).check();
    await checkboxesPage.checkbox(1).uncheck();

    await expect(checkboxesPage.checkbox(0)).toBeChecked();
    await expect(checkboxesPage.checkbox(1)).not.toBeChecked();
  });

  test('dropdown selection is applied', async ({ page }) => {
    const dropdownPage = new DropdownPage(page);
    await dropdownPage.open();
    await dropdownPage.select('Option 2');
    await expect(dropdownPage.dropdown).toHaveValue('2');
  });

  test('dynamic content appears after loading finishes', async ({ page }) => {
    const dynamicLoadingPage = new DynamicLoadingPage(page);
    await dynamicLoadingPage.open();
    await expect(dynamicLoadingPage.result).toBeHidden();

    await dynamicLoadingPage.start();

    // The page waits 5s before revealing the result, which exceeds the default 5s expect timeout.
    await expect(dynamicLoadingPage.result).toBeVisible({ timeout: 10_000 });
    await expect(dynamicLoadingPage.result).toHaveText('Hello World!');
    await expect(dynamicLoadingPage.loadingIndicator).toBeHidden();
  });
});
