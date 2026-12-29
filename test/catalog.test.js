const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

describe('Catalog & Sorting', function () {
  let driver;

  before(async function () {
    driver = await new Builder().forBrowser('chrome').build();
  });

  after(async function () {
    await driver.quit();
  });

  async function login() {
    await driver.get('https://www.saucedemo.com');
    await (await driver.wait(until.elementLocated(By.id('user-name')), 10000)).sendKeys('standard_user');
    await (await driver.wait(until.elementLocated(By.id('password')), 10000)).sendKeys('secret_sauce');
    await (await driver.wait(until.elementLocated(By.id('login-button')), 10000)).click();
    await driver.wait(until.elementLocated(By.css('.title')), 10000);
  }

  it('TC-04: каталог товаров отображается', async function () {
    await login();
    const items = await driver.findElements(By.css('.inventory_item'));
    assert.ok(items.length >= 6);
  });

  it('TC-05: сортировка по цене (от низкой к высокой)', async function () {
    await login();
    const select = await driver.wait(until.elementLocated(By.css('[data-test="product-sort-container"]')), 10000);
    await select.click();
    const option = await driver.wait(until.elementLocated(By.css('option[value="lohi"]')), 10000);
    await option.click();
    await driver.sleep(500);
    const prices = await driver.findElements(By.css('.inventory_item_price'));
    const priceValues = [];
    for (const p of prices) {
      const text = await p.getText();
      priceValues.push(parseFloat(text.replace('$', '')));
    }
    for (let i = 1; i < priceValues.length; i++) {
      assert.ok(priceValues[i] >= priceValues[i - 1], 'Цены должны быть по возрастанию');
    }
  });
});
