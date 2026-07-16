import { mock } from "jest-mock-extended";
import { Exchange } from "@arbot/domain/exchange/exchange";
import { Quotation } from "@arbot/domain/exchange/quotation";

it('should build exchange and validate getters', () => {
  const id = '47690f1f-9a40-41cc-97d5-7e22de972b4b';
  const name = 'ExchangeTest';
  const symbol = 'EXT';
  const tax = 0.5;
  const quotation: Quotation = mock<Quotation>();
  const exchange = new Exchange(id, name, symbol, tax, quotation);

  expect(exchange.getId()).toEqual(id);
  expect(exchange.getName()).toEqual(name);
  expect(exchange.getSymbol()).toEqual(symbol);
  expect(exchange.getQuotation()).toEqual(quotation);
  expect(exchange.getTax()).toEqual(tax);
});

it('should build exchange without nullables and validate getters', () => {
  const id = '47690f1f-9a40-41cc-97d5-7e22de972b4b';
  const name = 'ExchangeTest';
  const symbol = 'EXT';
  const tax = 0.5;

  const exchange = new Exchange(id, name, symbol, tax);

  expect(exchange.getId()).toEqual(id);
  expect(exchange.getName()).toEqual(name);
  expect(exchange.getSymbol()).toEqual(symbol);
  expect(exchange.getTax()).toEqual(tax);
});