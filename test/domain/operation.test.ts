import { Operation } from "@arbot/domain/arbitrage/operation";

it('shouldBuildOperationAndValidateGetters', () => {
  const type = 'sell';
  const exchange = 'EXC';
  const price = 10.000;

  const operation = new Operation(type, exchange, price);

  expect(operation.getType()).toEqual(type);
  expect(operation.getExchange()).toEqual(exchange);
  expect(operation.getPrice()).toEqual(price);
});