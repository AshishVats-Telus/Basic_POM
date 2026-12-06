import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class DynamicLoadingPage extends BasePage {
  protected readonly path = '/dynamic_loading/1';

  readonly startButton: Locator;
  readonly loadingIndicator: Locator;
  readonly result: Locator;

  constructor(page: Page) {
    super(page);
    this.startButton = page.getByRole('button', { name: 'Start' });
    this.loadingIndicator = page.locator('#loading');
    this.result = page.locator('#finish');
  }

  async start(): Promise<void> {
    await this.startButton.click();
  }
}
