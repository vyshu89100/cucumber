import { Given, When, Then, BeforeAll, AfterAll } from '@cucumber/cucumber';
import { chromium, Browser, Page, expect } from '@playwright/test';

let browser: Browser;
let page: Page;

BeforeAll(async () => {
  browser = await chromium.launch({ headless: false });
  page = await browser.newPage();
});

AfterAll(async () => {
  await browser.close();
});

Given('I am on the orange hrm login page', async function () {
  await page.goto('https://opensource-demo.orangehrmlive.com/', { waitUntil: 'domcontentloaded' });
});

When('I login with username as {string} password as {string}', async function (username: string, password: string) {
  await page.fill('input[name="username"]', username);
  await page.fill('input[name="password"]', password);
});

When('I click on the login button', async function () {
  await page.click('button[type="submit"]');
});

Then('I route to the orange hrm home page', async function () {
  await page.waitForURL('**/dashboard/index', { timeout: 10000 });
  await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
});
