import { Operation } from "@arbot/domain/arbitrage/operation";
import { Arbitrage } from "@arbot/domain/arbitrage/arbitrage";
import { Repository as ArbitrageRepository } from "@arbot/domain/arbitrage/repository";
import { Repository as ExchangeRepository } from "@arbot/domain/exchange/repository";
import { Repository as AccountRepository } from "@arbot/domain/account/repository";
import { Exchange } from "@arbot/domain/exchange/exchange";
import { Account } from "@arbot/domain/account/account";

export class Operator {
  private exchangeRepository: ExchangeRepository;
  private arbitrageRepository: ArbitrageRepository;
  private accountRepository: AccountRepository;

  public constructor(
    exchangeRepository: ExchangeRepository,
    arbitrageRepository: ArbitrageRepository,
    accountRepository: AccountRepository
  ) {
    this.exchangeRepository = exchangeRepository;
    this.arbitrageRepository = arbitrageRepository;
    this.accountRepository = accountRepository;
  }

  public async try(): Promise<boolean> {
    try {
      const exchanges: Exchange[] = await this.exchangeRepository.findAll();

      if (!exchanges) {
        return false;
      }

      console.log(exchanges);

      const sell: Exchange = this.getBestSell(exchanges);
      const buy: Exchange = this.getBestBuy(exchanges);

      const accounts: Account[] = await this.accountRepository.findByExchangePair(sell, buy);

      if (!accounts) {
        return false;
      }

      console.log('accounts', accounts);

      for (const account of accounts) {
        const sellValue = account.getOperationOption().getOperationValue() / sell.getQuotation().getSell();
        const buyValue = account.getOperationOption().getOperationValue() / buy.getQuotation().getBuy();
      
        const sellOperation: Operation = new Operation('sell', sell.getSymbol(), sellValue);
        const buyOperation: Operation = new Operation('buy', buy.getSymbol(), buyValue);

        const arbitrage: Arbitrage = new Arbitrage(sellOperation, buyOperation, account);

        console.log(exchanges);
        console.log(JSON.stringify(arbitrage));

        this.arbitrageRepository.save(arbitrage);
        console.log(JSON.stringify(arbitrage));
        return true;
      }
    } catch (error) {
      console.log(error);
      return false;
    }
  }

  private getBestSell(exchanges: Exchange[]): Exchange {
    return exchanges.sort((a, b) => (a.getQuotation().getSell() < b.getQuotation().getSell() ? 1 : -1))[0];
  }

  private getBestBuy(exchanges: Exchange[]): Exchange {
    return exchanges.sort((a, b) => (a.getQuotation().getBuy() > b.getQuotation().getBuy() ? 1 : -1))[0];
  }
}