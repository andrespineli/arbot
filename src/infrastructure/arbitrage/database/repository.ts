import ArbitrageModel from "@arbot/infrastructure/arbitrage/database/arbitrage"
import { Arbitrage } from "@arbot/domain/arbitrage/arbitrage";
import { Repository as ArbitrageRepository } from "@arbot/domain/arbitrage/repository";

export class Repository implements ArbitrageRepository {
  public save(arbitrage: Arbitrage): void {
    new ArbitrageModel({
      sell: {
        type: arbitrage.getSell().getType(),
        exchange: arbitrage.getSell().getExchange(),
        price: arbitrage.getSell().getPrice()
      },
      buy: {
        type: arbitrage.getBuy().getType(),
        exchange: arbitrage.getBuy().getExchange(),
        price: arbitrage.getBuy().getPrice()
      },
      profit: arbitrage.getProfit(),
      accountId: arbitrage.getAccount().getId()
    }).save();
  }
}