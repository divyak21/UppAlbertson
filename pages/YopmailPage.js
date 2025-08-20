// pages/YopmailPage.js

class YopmailPage {
  constructor(context) {
    this.context = context;
    this.page = null;
    this.inboxInput = '#login';
    this.inboxFrame = '#ifinbox';
    this.mailFrame = '#ifmail';
  }

  async openInbox(inbox) {
    this.page = await this.context.newPage();
    await this.page.goto('https://yopmail.com/en/');
    await this.page.fill(this.inboxInput, inbox);
    await this.page.press(this.inboxInput, 'Enter');
    await this.page.waitForSelector(this.inboxFrame);
  }

  async openLatestEmail() {
    const inboxFrame = await (await this.page.$(this.inboxFrame)).contentFrame();
    await inboxFrame.waitForSelector('div.m');
    await inboxFrame.locator('div.m').first().click();
  }

  async extractOtp() {
    const mailFrame = await (await this.page.$(this.mailFrame)).contentFrame();
    await this.page.waitForTimeout(5000);

    let mailText = await mailFrame.evaluate(() => document.body.innerText);
    const match = mailText.match(/\d{6,8}/);

    if (!match) throw new Error("OTP not found in email.");
    return match[0];
  }
}

module.exports = YopmailPage;
