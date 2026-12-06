import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class DropdownPage extends BasePage {
  protected readonly path = '/dropdown';

  readonly dropdown: Locator;

  constructor(page: Page) {
    super(page);
    this.dropdown = page.locator('#dropdown');
  }

  async select(label: string): Promise<void> {
    await this.dropdown.selectOption({ label });
  }
}
