import { Operation } from "@arbot/domain/arbitrage/operation";
import { Account } from "@arbot/domain/account/account";

export class Arbitrage {
  private sell: Operation;
  private buy: Operation;
  private profit: number;
  private account: Account;

  public constructor(sell: Operation, buy: Operation, account: Account) {
    this.sell = sell;
    this.buy = buy;
    this.profit = this.sell.getPrice() - this.buy.getPrice();
    this.account = account;
    this.validateMinValue();
  }

  private validateMinValue(): void {
    if (this.getProfit() < this.account.getOperationOption().getMinProfit()) {
      throw new Error('Profit is less then minimum for account.');
    }
  }

  public getSell(): Operation {
    return this.sell;
  }

  public getBuy(): Operation {
    return this.buy;
  }

  public getProfit(): number {
    return this.profit;
  }

  public getAccount(): Account {
    return this.account;
  }
}