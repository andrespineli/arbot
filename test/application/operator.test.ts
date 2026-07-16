import { mock } from 'jest-mock-extended';
import { Operator } from "@arbot/application/operator";
import { Repository as ExchangeRepository } from '@arbot/domain/exchange/repository';
import { Repository as ArbitrageRepository } from '@arbot/domain/arbitrage/repository';
import { Repository as AccountRepository } from '@arbot/domain/account/repository';
import { Exchange } from '@arbot/domain/exchange/exchange';
import { Quotation } from '@arbot/domain/exchange/quotation';
import { Account } from '@arbot/domain/account/account';
import { OperationOption } from '@arbot/domain/account/operation-option';

it('Should try operate with success', async () => {
  const exc1 = mock<Exchange>();
  const quot1 = mock<Quotation>();
  
  quot1.getBuy.mockReturnValue(10000);
  quot1.getSell.mockReturnValue(10000);

  exc1.getSymbol.mockReturnValue('EXC1');
  exc1.getTax.mockReturnValue(0.5);
  exc1.getQuotation.mockReturnValue(quot1);

  const exc2 = mock<Exchange>();
  const quot2 = mock<Quotation>();
  
  quot2.getBuy.mockReturnValue(9000);
  quot2.getSell.mockReturnValue(9000);

  exc2.getSymbol.mockReturnValue('EXC2');
  exc2.getTax.mockReturnValue(0.5);
  exc2.getQuotation.mockReturnValue(quot2);

  const exc3 = mock<Exchange>();
  const quot3 = mock<Quotation>();
  
  quot3.getBuy.mockReturnValue(8000);
  quot3.getSell.mockReturnValue(8000);

  exc3.getSymbol.mockReturnValue('EXC3');
  exc3.getTax.mockReturnValue(0.5);
  exc3.getQuotation.mockReturnValue(quot3);

  const exc4 = mock<Exchange>();
  const quot4 = mock<Quotation>();
  
  quot4.getBuy.mockReturnValue(7000);
  quot4.getSell.mockReturnValue(7000);

  exc4.getSymbol.mockReturnValue('EXC4');
  exc4.getTax.mockReturnValue(0.5);
  exc4.getQuotation.mockReturnValue(quot4);

  const exchanges: Exchange[] = [
    exc1,
    exc2,
    exc3,
    exc4
  ];

  const exchange = mock<Exchange>();

  const exchangeRepository = mock<ExchangeRepository>();
  exchangeRepository.findAll.mockReturnValue(Promise.resolve(exchanges));

  const arbitrageRepository = mock<ArbitrageRepository>();

  const operationOption = mock<OperationOption>();
  const account = mock<Account>();
  account.getOperationOption.mockReturnValue(operationOption);

  const accountRepository = mock<AccountRepository>();
  accountRepository.findByExchangePair.mockReturnValue(Promise.resolve([account]));

  const operator = new Operator(exchangeRepository, arbitrageRepository, accountRepository);

  expect(await operator.try()).toBeTruthy();
});

it('Should not operate without exchanges', async () => {
  const exchangeRepository = mock<ExchangeRepository>();
  const arbitrageRepository = mock<ArbitrageRepository>();
  const accountRepository = mock<AccountRepository>();

  const operator = new Operator(exchangeRepository, arbitrageRepository, accountRepository);

  expect(await operator.try()).toBeFalsy();
});

it('Should not operate without accounts', async () => {
  const exchange = mock<Exchange>();
  const exchangeRepository = mock<ExchangeRepository>();
  exchangeRepository.findAll.mockReturnValue(Promise.resolve([exchange]));
  const arbitrageRepository = mock<ArbitrageRepository>();
  const accountRepository = mock<AccountRepository>();

  const operator = new Operator(exchangeRepository, arbitrageRepository, accountRepository);

  expect(await operator.try()).toBeFalsy();
});