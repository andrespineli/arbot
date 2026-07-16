import { Account as AccountDTO } from "@arbot/application/account/account";

it('testAccountDTOBuildShouldReturnAccountDTO', () => {
  const data = {
    name: 'Mr. Tests',
    email: 'testing@test.com',
    password: '123456',
    operationOption: {
      operationValue: 10,
      minProfit: 10
    }
  };

  const accountDTO = AccountDTO.build(data);

  expect(data).toEqual(accountDTO);
});

it('testAccountDTOBuildWithoutOperationOptionShouldReturnAccountDTO', () => {
  const data: any = {
    name: 'Mr. Tests',
    email: 'testing@test.com',
    password: '123456',
    operationOption: null
  };

  const accountDTO = AccountDTO.build(data);

  expect(data).toEqual(accountDTO);
});