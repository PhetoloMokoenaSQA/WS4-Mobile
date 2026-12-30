import { $ } from '@wdio/globals';
import BasePage from './base.page.js';

class RegisterPage extends BasePage {
  get email() { return $('#emailControl'); }
  get password() { return $('#passwordControl'); }
  get repeat() { return $('#repeatPasswordControl'); }
  get submit() { return $('#registerButton'); }
}

export default new RegisterPage();
