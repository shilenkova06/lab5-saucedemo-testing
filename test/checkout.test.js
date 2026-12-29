const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

describe('Checkout', function () {
  let driver;

  beforeEach(async function () {
    driver = await new Builder().forBrowser('chrome').build();
    await driver.get('https://www.saucedemo.com');
    await (await driver.wait(until.elementLocated(By.id('user-name')), 10000)).sendKeys('standard_user');
    await (await driver.wait(until.elementLocated(By.id('password')), 10000)).sendKeys('secret_sauce');
    await (await driver.wait(until.elementLocated(By.id('login-button')), 10000)).click();
    await driver.wait(until.elementLocated(By.css('.title')), 10000);
    const addBtn = await driver.wait(until.elementLocated(By.css('button[data-test="add-to-cart-sauce-labs-backpack"]')), 10000);
    await addBtn.click();
  });

  afterEach(async function () {
    await driver.quit();
  });

  it('TC-09: оформление заказа', async function () {
    await (await driver.wait(until.elementLocated(By.css('.shopping_cart_link')), 10000)).click();
    await (await driver.wait(until.elementLocated(By.id('checkout')), 10000)).click();
    await (await driver.wait(until.elementLocated(By.id('first-name')), 10000)).sendKeys('Ivan');
    await (await driver.wait(until.elementLocated(By.id('last-name')), 10000)).sendKeys('Ivanov');
    await (await driver.wait(until.elementLocated(By.id('postal-code')), 10000)).sendKeys('123456');
    await (await driver.wait(until.elementLocated(By.id('continue')), 10000)).click();
    await (await driver.wait(until.elementLocated(By.id('finish')), 10000)).click();
    const complete = await driver.wait(until.elementLocated(By.css('.complete-header')), 10000);
    const text = await complete.getText();
    assert.ok(text.includes('Thank you for your order!'));
  });

  it('TC-10: итоговая сумма на Checkout Overview', async function () {
    await (await driver.wait(until.elementLocated(By.css('.shopping_cart_link')), 10000)).click();
    await (await driver.wait(until.elementLocated(By.id('checkout')), 10000)).click();
    await (await driver.wait(until.elementLocated(By.id('first-name')), 10000)).sendKeys('Ivan');
    await (await driver.wait(until.elementLocated(By.id('last-name')), 10000)).sendKeys('Ivanov');
    await (await driver.wait(until.elementLocated(By.id('postal-code')), 10000)).sendKeys('123456');
    await (await driver.wait(until.elementLocated(By.id('continue')), 10000)).click();
    const subtotal = await driver.wait(until.elementLocated(By.css('.summary_subtotal_label')), 10000);
    const text = await subtotal.getText();
    assert.ok(text.includes('Item total'));
  });
});
