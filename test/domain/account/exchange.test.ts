import { Exchange } from "@arbot/domain/account/exchange";

it('shouldBuildExchangeAndValidateGetters', () => {
  const symbol: string = 'EXT';

  const exchange: Exchange = new Exchange(symbol);

  expect(exchange.getSymbol()).toEqual(symbol);
});