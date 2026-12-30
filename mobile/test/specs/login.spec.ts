import { $, browser, expect } from '@wdio/globals';
import loginPage from '../pageobjects/login.page.js';
import { createUser } from '../helpers/api.js';

describe('Login', () => {
  it('shows an error for a wrong password', async () => {
    await loginPage.open('/#/login');
    await loginPage.login('nobody@example.com', 'wrong-password');
    await expect(loginPage.error).toHaveText('Invalid email or password.');
  });

  it('logs in a valid user', async () => {
    const user = await createUser();
    await loginPage.open('/#/login');
    await loginPage.login(user.email, user.password);
    await browser.waitUntil(
      async () => Boolean(await browser.execute(() => localStorage.getItem('token'))),
      { timeoutMsg: 'No login token was saved' },
    );
  });

  it('disables the login button when fields are empty', async () => {
    await loginPage.open('/#/login');
    await expect(loginPage.submit).toBeDisabled();
  });

  it('links to the registration page', async () => {
    await loginPage.open('/#/login');
    await $('a[href="#/register"]').click();
    await expect(browser).toHaveUrl(expect.stringContaining('/register'));
  });
});
