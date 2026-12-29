const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

describe('Login', function () {
  let driver;

  before(async function () {
    driver = await new Builder().forBrowser('chrome').build();
  });

  after(async function () {
    await driver.quit();
  });

  it('TC-01: открытие страницы логина', async function () {
    await driver.get('https://www.saucedemo.com');
    const loginBtn = await driver.wait(until.elementLocated(By.id('login-button')), 10000);
    assert.ok(loginBtn);
  });

  it('TC-02: успешный вход', async function () {
    await driver.get('https://www.saucedemo.com');
    const username = await driver.wait(until.elementLocated(By.id('user-name')), 10000);
    await username.sendKeys('standard_user');
    const password = await driver.wait(until.elementLocated(By.id('password')), 10000);
    await password.sendKeys('secret_sauce');
    const submit = await driver.wait(until.elementLocated(By.id('login-button')), 10000);
    await submit.click();
    const title = await driver.wait(until.elementLocated(By.css('.title')), 10000);
    const text = await title.getText();
    assert.strictEqual(text, 'Products');
  });

  it('TC-03: неверный пароль', async function () {
    await driver.get('https://www.saucedemo.com');
    await (await driver.wait(until.elementLocated(By.id('user-name')), 10000)).sendKeys('standard_user');
    await (await driver.wait(until.elementLocated(By.id('password')), 10000)).sendKeys('wrong_password');
    await (await driver.wait(until.elementLocated(By.id('login-button')), 10000)).click();
    const error = await driver.wait(until.elementLocated(By.css('[data-test="error"]')), 10000);
    const text = await error.getText();
    assert.ok(text.includes('Epic sadface'));
  });
});
