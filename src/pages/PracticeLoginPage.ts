import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class PracticeLoginPage extends BasePage {
    protected readonly path = 'https://practicetestautomation.com/practice-test-login/';

    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly submitButton: Locator;
    readonly errorMessage: Locator;       // with the other fields



    constructor(page: Page) {
        super(page);
        this.usernameInput = page.locator('#username');
        // this.usernameInput = page.locator('//input[@id="username"]');
        this.passwordInput = page.locator('#password');
        this.submitButton = page.getByRole('button', { name: 'Submit' });
        this.errorMessage = page.locator('#error');   // in the constructor
        // TODO: passwordInput  -> same idea, id is "password"
        // TODO: submitButton   -> try page.getByRole('button', { name: 'Submit' })
    }

    async login(username: string, password: string): Promise<void> {
        // TODO: fill username, fill password, click submit
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.submitButton.click();

    }
}