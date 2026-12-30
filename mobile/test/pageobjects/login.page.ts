import { $ } from '@wdio/globals';
import BasePage from './base.page.js';

class LoginPage extends BasePage {
  get email() { return $('#email'); }
  get password() { return $('#password'); }
  get submit() { return $('#loginButton'); }
  get error() { return $('.error'); }

  async login(email: string, password: string) {
    await this.email.waitForDisplayed();
    await this.email.setValue(email);
    await this.password.setValue(password);
    await this.submit.waitForClickable();
    await this.submit.click();
  }
}

export default new LoginPage();
