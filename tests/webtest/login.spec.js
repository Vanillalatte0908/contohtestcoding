import { test, expect }from '@playwright/test';

test('contoh login', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');
    await page.getByLabel('Username').fill('tomsmith');
    await page.getByLabel('Password').fill('SuperSecretPassword!');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.waitForTimeout(2000);
    await expect(page.getByText('Welcome to the Secure Area')).toBeVisible();
    await page.screenshot({ path: 'login-success.png' });
});
