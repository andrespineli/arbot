import { Account } from "@arbot/domain/account/account";
import { Account as AccountDTO } from "@arbot/application/account/account";

export interface RegisterService {
  execute(account: AccountDTO): Promise<Account>;
}