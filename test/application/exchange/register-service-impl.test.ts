import { mock } from 'jest-mock-extended';
import { RegisterServiceImpl as ExchangeRegisterServiceImpl } from "@arbot/application/exchange/register-service-impl"
import { Repository as ExchangeRepository } from '@arbot/domain/exchange/repository';
import { Exchange } from '@arbot/domain/exchange/exchange';
import { Exchange as ExchangeDTO } from "@arbot/application/exchange/exchange";

it('shouldRegisterExchangeAndReturnExchange', async () => {
  const data = {
    name: 'Exchange Test',
    symbol: 'EXT',
    tax: 0.4
  };

  const exchangeDTO = ExchangeDTO.build(data);

  const exchange = mock<Promise<Exchange>>();
  const repository = mock<ExchangeRepository>();
  repository.save.mockReturnValue(exchange);

  const registerService = new ExchangeRegisterServiceImpl(repository);

  expect(await registerService.execute(exchangeDTO)).toEqual(exchange);
});

it('shouldNotRegisterExchangeIfSymbolAlreadyExists', async () => {
  const data = {
    name: 'Exchange Test',
    symbol: 'EXT',
    tax: 0.4
  };

  const exchangeDTO = ExchangeDTO.build(data);

  const exchange = mock<Promise<Exchange>>();
  const repository = mock<ExchangeRepository>();
  repository.save.mockReturnValue(exchange);
  repository.findBySymbol.mockReturnValue(exchange);

  const registerService = new ExchangeRegisterServiceImpl(repository);

  await expect(registerService.execute(exchangeDTO))
    .rejects.toThrow(new Error('"symbol" EXT already exists.'));

});