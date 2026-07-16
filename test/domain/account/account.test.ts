import { mock } from "jest-mock-extended";
import { Account } from "@arbot/domain/account/account";
import { Exchange } from "@arbot/domain/account/exchange";
import { OperationOption } from "@arbot/domain/account/operation-option";

it('shouldBuildAccountAndValidateGetters', () => {
  const id: string = 'cab7037c-8446-490b-80e8-af14d16b40d1';
  const name: string = 'Mr. Tests';
  const email: string = 'mrtest@testing.com';
  const password: string = 'mysupersecretpassword';
  const operationOption: OperationOption = mock<OperationOption>();
  const exchanges: Exchange[] = mock<Exchange[]>();

  const account = new Account(id, name, email, password, operationOption, exchanges);

  expect(account.getId()).toEqual(id);
  expect(account.getName()).toEqual(name);
  expect(account.getEmail()).toEqual(email);
  expect(account.getPassword()).toEqual(password);
  expect(account.getOperationOption()).toEqual(operationOption);
  expect(account.getExchanges()).toEqual(exchanges);
});

it('shouldBuildAccountWithoutNullableAndValidateGetters', () => {
  const id: string = 'cab7037c-8446-490b-80e8-af14d16b40d1';
  const name: string = 'Mr. Tests';
  const email: string = 'mrtest@testing.com';
  const password: string = 'mysupersecretpassword';

  const account = new Account(id, name, email, password);

  expect(account.getId()).toEqual(id);
  expect(account.getName()).toEqual(name);
  expect(account.getEmail()).toEqual(email);
  expect(account.getPassword()).toEqual(password);
});