import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckboxesPage extends BasePage {
  protected readonly path = '/checkboxes';

  readonly checkboxes: Locator;

  constructor(page: Page) {
    super(page);
    this.checkboxes = page.getByRole('checkbox');
  }

  checkbox(index: number): Locator {
    return this.checkboxes.nth(index);
  }
}
