import { Ticker } from "@arbot/infrastructure/exchange/http/ticker";

it('shouldBuildTickerAndValidateGetters', () => {
  const price = 10.000;

  const ticker = new Ticker(price);

  expect(ticker.getPrice()).toEqual(price);
});