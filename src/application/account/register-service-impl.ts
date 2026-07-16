import { RegisterService } from "@arbot/application/account/register-service";
import { Account } from "@arbot/domain/account/account";
import { Repository } from "@arbot/domain/account/repository";
import { v4 as uuidv4 } from "uuid";
import { OperationOption } from "@arbot/domain/account/operation-option";
import { OperationOption as OperationOptionDTO } from "@arbot/application/account/operation-option";
import { Account as AccountDTO } from "@arbot/application/account/account";

export class RegisterServiceImpl implements RegisterService {
  private repository: Repository;

  public constructor(repository: Repository) {
    this.repository = repository;
  }

  public async execute(account: AccountDTO): Promise<Account> {

    await this.validateIsUnique(account.getEmail());

    return this.repository.save(this.buildAccount(account));
  }

  private async validateIsUnique(email: string): Promise<void> {
    if (await this.repository.findByEmail(email)) {
      throw new Error(`\"email\" ${email} already exists.`);
    }
  }

  private buildAccount(account: AccountDTO): Account {
    return new Account(
      uuidv4(),
      account.getName(),
      account.getEmail(),
      account.getPassword(),
      this.buildOperationOption(account.getOperationOption())
    );
  }

  private buildOperationOption(operationOption: OperationOptionDTO | null): OperationOption | null {
    return operationOption
      ? new OperationOption(operationOption.getOperationValue(), operationOption.getMinProfit())
      : null;
  }

}