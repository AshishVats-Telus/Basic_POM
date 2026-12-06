import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class SecureAreaPage extends BasePage {
  protected readonly path = '/secure';

  readonly heading: Locator;
  readonly flashMessage: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { level: 2 });
    this.flashMessage = page.locator('#flash');
    this.logoutLink = page.getByRole('link', { name: 'Logout' });
  }

  async logout(): Promise<void> {
    await this.logoutLink.click();
  }
}
