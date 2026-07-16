import { mock } from 'jest-mock-extended';
import { Arbitrage } from "@arbot/domain/arbitrage/arbitrage";
import { Operation } from '@arbot/domain/arbitrage/operation';
import { Account } from '@arbot/domain/account/account';
import { OperationOption } from '@arbot/domain/account/operation-option';

it('shouldBuildArbitrageAndValidateGetters', () => {
  const sell = mock<Operation>();
  const buy = mock<Operation>();
  const account = mock<Account>();
  const operationOption = mock<OperationOption>();
  account.getOperationOption.mockReturnValue(operationOption);

  sell.getPrice.mockReturnValue(100);
  buy.getPrice.mockReturnValue(90);

  const arbitrage = new Arbitrage(sell, buy, account);

  expect(arbitrage.getSell()).toEqual(sell);
  expect(arbitrage.getBuy()).toEqual(buy);
  expect(arbitrage.getProfit()).toEqual(10);
  expect(arbitrage.getAccount()).toBe(account);
  expect(sell.getPrice).toHaveBeenCalledTimes(1);
  expect(buy.getPrice).toHaveBeenCalledTimes(1);
});