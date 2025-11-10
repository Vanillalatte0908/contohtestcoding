import {test, expect} from '@playwright/test';

class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.getByLabel('Username');
    this.passwordInput = page.getByLabel('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.successMessage = page.getByText('Welcome to the Secure Area');
  }

  async navigate() {
    await this.page.goto('https://the-internet.herokuapp.com/login');
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async verifyLoginSuccess() {
    await expect(this.successMessage).toBeVisible();
  }
}

test('contoh login dengan Page Object Model', async ({ page }) => {
  const loginPage = new LoginPage(page);
  
  await loginPage.navigate();
  await loginPage.login('tomsmith', 'SuperSecretPassword!');
  await page.waitForTimeout(2000);
  await loginPage.verifyLoginSuccess();
  await page.screenshot({ path: 'login-success.png' });
}); 

test('contoh login gagal dengan Page Object Model', async ({ page }) => {
  const loginPage = new LoginPage(page);
  
  await loginPage.navigate();
  await loginPage.login('invalidUser', 'invalidPassword');
  await page.waitForTimeout(2000);
  await expect(page.getByText('Your username is invalid!')).toBeVisible();
  await page.screenshot({ path: 'login-failure.png' });
});