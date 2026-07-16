import { mock } from 'jest-mock-extended';
import { RegisterServiceImpl as AccountRegisterServiceImpl } from '@arbot/application/account/register-service-impl';
import { Repository as AccountRepository } from '@arbot/domain/account/repository';
import { Account } from '@arbot/domain/account/account';
import { Account as AccountDTO } from "@arbot/application/account/account";

it('shouldRegisterAccountAndReturn', async () => {
  const data = {
    name: 'Mr. Tests',
    email: 'testing@test.com',
    password: '123456',
    operationOption: {
      operationValue: 10,
      minValue: 10
    }
  };

  const repository = mock<AccountRepository>();
  const accountMock = mock<Promise<Account>>();
  repository.save.mockReturnValue(accountMock);

  const registerHandler = new AccountRegisterServiceImpl(repository);

  const dto = AccountDTO.build(data);

  const result: Account = await registerHandler.execute(dto);

  expect(result).toEqual(accountMock);
  expect(repository.save).toHaveBeenCalledWith(expect.any(Account));
});

it('shouldRegisterAccountWithoutRequiredParamtersAndReturn', async () => {
  const data = {
    name: 'Mr. Tests',
    email: 'testing@test.com',
    password: '123456'
  };

  const repository = mock<AccountRepository>();
  const accountMock = mock<Promise<Account>>();
  repository.save.mockReturnValue(accountMock);

  const registerHandler = new AccountRegisterServiceImpl(repository);

  const dto = AccountDTO.build(data);

  const result: Account = await registerHandler.execute(dto);

  expect(result).toEqual(accountMock);
  expect(repository.save).toHaveBeenCalledWith(expect.any(Account));
});


it('shouldNotRegisterAccountWithAlreadyExistentEmail', async () => {
  const data = {
    name: 'Mr. Tests',
    email: 'testing@test.com',
    password: '123456',
    operationOption: {
      operationValue: 10,
      minValue: 10
    }
  };

  const repository = mock<AccountRepository>();
  const accountMock = mock<Promise<Account>>();
  repository.findByEmail.mockReturnValue(accountMock);

  const dto = AccountDTO.build(data);

  const registerHandler = new AccountRegisterServiceImpl(repository);

  await expect(registerHandler.execute(dto))
    .rejects.toThrow(new Error('"email" testing@test.com already exists.'));

  expect(repository.findByEmail).toHaveBeenCalledWith(data.email);

});
