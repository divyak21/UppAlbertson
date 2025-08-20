// feature/step_definitions/albertsons-login-steps.js

const { Given, When, Then, Before, After, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const { expect } = require('@playwright/test');

// Import Page Objects
const LoginPage = require('../../pages/LoginPage');
const YopmailPage = require('../../pages/YopmailPage');

setDefaultTimeout(120000);

let browser, context, page, loginPage, yopmailPage;
let testEmail, yopmailInbox, extractedOTP;

// === Hooks ===
Before(async function () {
  browser = await chromium.launch({ headless: false }); // run in headed mode
  context = await browser.newContext();
  page = await context.newPage();
  loginPage = new LoginPage(page);
  yopmailPage = new YopmailPage(context);
});

After(async function () {
  if (browser) await browser.close();
});

// === Background ===
Given('I have a valid test email account {string}', function (email) {
  testEmail = email;
  yopmailInbox = email.split('@')[0];
});

Given('I have access to the YOPmail inbox {string}', function (inbox) {
  yopmailInbox = inbox;
});

// === Steps ===
Given('I navigate to the Albertsons Partner Portal login page', async function () {
  await loginPage.navigate();
});

When('I enter my email address for authentication', async function () {
  await loginPage.enterEmail(testEmail);
});

When('I click the Next button to proceed', async function () {
  await loginPage.clickNext();
});

Then('I should be redirected to Microsoft authentication', async function () {
  expect(page.url()).toContain('login.microsoftonline.com');
});

Then('I should receive a verification email', async function () {
  await page.waitForTimeout(5000);
});

When('I open YOPmail to check my inbox', async function () {
  await yopmailPage.openInbox(yopmailInbox);
});

When('I find the verification email from Microsoft', async function () {
  await yopmailPage.openLatestEmail();
});

When('I extract the OTP code from the email', async function () {
  extractedOTP = await yopmailPage.extractOtp();
});

When('I return to the login page', async function () {
  await page.bringToFront();
});

When('I enter the OTP code', async function () {
  await loginPage.enterOtp(extractedOTP);
});

When('I click the verify button', async function () {
  await loginPage.clickVerify();
});

Then('I should be successfully logged into the Albertsons Partner Portal', async function () {
  await loginPage.verifySuccessfulLogin();
});

Then('I should see the portal dashboard', async function () {
  await expect(page).toHaveURL(/partner-uat\.albertsons\.com\/memsp-ui-shell/);
  console.log("✅ Portal Dashboard is visible!");
});
