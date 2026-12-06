import { test, expect } from '@playwright/test';
import { PracticeLoginPage } from '../src/pages/PracticeLoginPage';
import { practiceUsers, practiceErrors } from '../src/data/testData';

test('valid login shows success page', async ({ page }) => {
    const loginPage = new PracticeLoginPage(page);
    await loginPage.open();
    await loginPage.login('student', 'Password123');

    await expect(page).toHaveURL(/logged-in-successfully/);
    await expect(page.getByText('Congratulations student')).toBeVisible();

    // TODO: expect the URL to contain 'logged-in-successfully'
    // TODO: expect the text 'Congratulations student' to be visible
    //       hint: page.getByText('Congratulations student')
});

test('wrong username shows an error', async ({ page }) => {
    const loginPage = new PracticeLoginPage(page);
    await loginPage.open();
    //await loginPage.login('wronguser', 'Password123');
    await loginPage.login(practiceUsers.wrongUsername.username, practiceUsers.wrongUsername.password);
    await expect(loginPage.errorMessage).toHaveText(practiceErrors.username);

    //   await expect(loginPage.errorMessage).toBeVisible();
    //   await expect(loginPage.errorMessage).toHaveText('Your username is wrong!');
    //   await expect(page).toHaveURL(/practice-test-login/);
});