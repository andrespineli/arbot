import { Exchange as AccountExchange } from "@arbot/domain/account/exchange";
import { Exchange } from "@arbot/domain/exchange/exchange";
import { Repository as AccountRepository } from "@arbot/domain/account/repository";
import AccountModel, { IAccount } from "@arbot/infrastructure/account/database/model";
import { Account } from "@arbot/domain/account/account";
import { OperationOption } from "@arbot/domain/account/operation-option";

export class Repository implements AccountRepository {
  public async save(account: Account): Promise<Account> {
    const data = await new AccountModel({
      id: account.getId(),
      name: account.getName(),
      email: account.getEmail(),
      password: account.getPassword(),
      operationOption: account.getOperationOption(),
      exchanges: account.getExchanges()
    }).save();

    return this.buildAccount(data);
  }

  public async findByEmail(email: string): Promise<Account | null> {
    const data = await AccountModel.findOne({ email: email });
    return data ? this.buildAccount(data) : null;
  }

  public async findByExchangePair(exchange1: Exchange, exchange2: Exchange): Promise<Account[]> {
    const data = await AccountModel.find({
      $and: [
        { 'exchanges.symbol': exchange1.getSymbol() },
        { 'exchanges.symbol': exchange2.getSymbol() }
      ]
    });

    const accounts: Account[] = [];

    for (const account of data) {
      accounts.push(this.buildAccount(account));
    }

    return accounts;
  }

  private buildAccount(data: IAccount): Account {
    const exchanges: AccountExchange[] = [];

    for (const ex of data.exchanges) {
      exchanges.push(new AccountExchange(ex.symbol));
    }

    const operationOption = data.operationOption
      ? new OperationOption(data.operationOption.operationValue, data.operationOption.minProfit)
      : null;

    return new Account(data.id, data.name, data.email, data.password, operationOption, exchanges);
  }
}

