const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

describe('Cart', function () {
  let driver;

  beforeEach(async function () {
    driver = await new Builder().forBrowser('chrome').build();
    await driver.get('https://www.saucedemo.com');
    await (await driver.wait(until.elementLocated(By.id('user-name')), 10000)).sendKeys('standard_user');
    await (await driver.wait(until.elementLocated(By.id('password')), 10000)).sendKeys('secret_sauce');
    await (await driver.wait(until.elementLocated(By.id('login-button')), 10000)).click();
    await driver.wait(until.elementLocated(By.css('.title')), 10000);
  });

  afterEach(async function () {
    await driver.quit();
  });

  it('TC-06: добавление товара в корзину', async function () {
    const addBtn = await driver.wait(until.elementLocated(By.css('button[data-test="add-to-cart-sauce-labs-backpack"]')), 10000);
    await addBtn.click();
    const badge = await driver.wait(until.elementLocated(By.css('.shopping_cart_badge')), 10000);
    const count = await badge.getText();
    assert.strictEqual(count, '1');
  });

  it('TC-07: просмотр корзины', async function () {
    const addBtn = await driver.wait(until.elementLocated(By.css('button[data-test="add-to-cart-sauce-labs-backpack"]')), 10000);
    await addBtn.click();
    const cartLink = await driver.wait(until.elementLocated(By.css('.shopping_cart_link')), 10000);
    await cartLink.click();
    const item = await driver.wait(until.elementLocated(By.css('.cart_item')), 10000);
    assert.ok(item);
  });

  it('TC-08: добавление двух товаров — счётчик = 2', async function () {
    const addBtn1 = await driver.wait(until.elementLocated(By.css('button[data-test="add-to-cart-sauce-labs-backpack"]')), 10000);
    await addBtn1.click();
    const addBtn2 = await driver.wait(until.elementLocated(By.css('button[data-test="add-to-cart-sauce-labs-bike-light"]')), 10000);
    await addBtn2.click();
    const badge = await driver.wait(until.elementLocated(By.css('.shopping_cart_badge')), 10000);
    const count = await badge.getText();
    assert.strictEqual(count, '2');
  });
});
