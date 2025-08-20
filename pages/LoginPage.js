// pages/LoginPage.js

class LoginPage {
  constructor(page) {
    this.page = page;
    this.emailInput = 'input[name="loginfmt"], input[type="email"]';
    this.nextButton = '#idSIButton9';
    this.otpInput = 'input[name="otc"]';
    this.verifyButton = '#idSIButton9';
  }

  async navigate() {
    await this.page.goto('https://partner-uat.albertsons.com/memsp-ui-shell/meupp/');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async enterEmail(email) {
    await this.page.waitForSelector(this.emailInput);
    await this.page.fill(this.emailInput, email);
  }

  async clickNext() {
    await this.page.click(this.nextButton);
  }

  async enterOtp(otp) {
    console.log(`Entering OTP: ${otp}`);
    try {
      await this.page.waitForSelector(this.otpInput, { timeout: 10000 });
      await this.page.fill(this.otpInput, otp);
    } catch {
      try {
        await this.page.fill('input[type="text"]', otp);
      } catch {
        await this.page.fill('input[placeholder*="code"], input[placeholder*="Code"]', otp);
      }
    }
  }

  async clickVerify() {
    await this.page.waitForSelector(this.verifyButton, { timeout: 10000 });
    await this.page.click(this.verifyButton);
  }

  async verifySuccessfulLogin() {
    await this.page.waitForURL('**/memsp-ui-shell/**', { timeout: 30000 });
    console.log("Successfully logged into Albertsons Partner Portal!");
  }
}

module.exports = LoginPage;
