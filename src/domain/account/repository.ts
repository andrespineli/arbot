import { Account } from "@arbot/domain/account/account";
import { Exchange } from "@arbot/domain/exchange/exchange";

export interface Repository {
  save(account: Account): Promise<Account>;
  findByEmail(email: string): Promise<Account | null>;
  findByExchangePair(exchange1: Exchange, exchange2: Exchange): Promise<Account[]>
}