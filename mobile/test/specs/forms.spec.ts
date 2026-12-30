import { $, expect } from '@wdio/globals';
import registerPage from '../pageobjects/register.page.js';

describe('Forms', () => {
  it('disables register when the form is empty', async () => {
    await registerPage.open('/#/register');
    await expect(registerPage.submit).toBeDisabled();
  });

  it('keeps register disabled when passwords do not match', async () => {
    await registerPage.open('/#/register');
    await registerPage.email.setValue('new@example.com');
    await registerPage.password.setValue('Password123!');
    await registerPage.repeat.setValue('Different123!');
    await expect(registerPage.submit).toBeDisabled();
  });

  it('locks the security answer until an email is entered', async () => {
    await registerPage.open('/#/forgot-password');
    await expect($('#securityAnswer')).toBeDisabled();
  });

  it('disables feedback submit when the form is empty', async () => {
    await registerPage.open('/#/contact');
    await expect($('#submitButton')).toBeDisabled();
  });
});
