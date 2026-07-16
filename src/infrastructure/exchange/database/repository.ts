import ExchangeModel from "@arbot/infrastructure/exchange/database/model";
import { Mbt } from "@arbot/infrastructure/exchange/http/mbt";
import { Nvx } from "@arbot/infrastructure/exchange/http/nvx";
import { Bty } from "@arbot/infrastructure/exchange/http/bty";
import { Bct } from "@arbot/infrastructure/exchange/http/bct";
import { Adapter as ExchangeAdapter } from "@arbot/infrastructure/exchange/http/adapter";
import { Exchange } from "@arbot/domain/exchange/exchange";
import { Quotation } from "@arbot/domain/exchange/quotation";
import { Repository as ExchangeRepository } from "@arbot/domain/exchange/repository";


interface ExchangeAdapterMap {
  [key: string]: any
}

export class Repository implements ExchangeRepository {
  private readonly EXCHANGE_ADAPTER: ExchangeAdapterMap = {
    MBT: Mbt,
    NVX: Nvx,
    BTY: Bty,
    BCT: Bct
  };

  public async save(exchange: Exchange): Promise<Exchange> {
    const data = await new ExchangeModel({
      id: exchange.getId(),
      name: exchange.getName(),
      symbol: exchange.getSymbol(),
      tax: exchange.getTax()
    }).save();

    return new Exchange(data.id, data.name, data.symbol, data.tax);
  }

  public async findBySymbol(symbol: string): Promise<Exchange | null> {
    const data = await ExchangeModel.findOne({ symbol: symbol });

    return data
      ? new Exchange(data.id, data.name, data.symbol, data.tax)
      : null;
  }

  public async findAll(): Promise<Exchange[]> {
    const exchanges: Exchange[] = [];
    const data = await ExchangeModel.find();

    for (const ex of data) {
      try {
        const price = await this.getGrossPrice(ex.symbol);
        const quotation = new Quotation(ex.tax, price);
        exchanges.push(new Exchange(ex.id, ex.name, ex.symbol, ex.tax, quotation));
      } catch (error) {
        console.log(error.message);
      }
    }

    return exchanges;
  }

  private async getGrossPrice(symbol: string): Promise<number> {
    if (!this.EXCHANGE_ADAPTER[symbol]) {
      throw new Error(`Exchange adapter to symbol ${symbol} not found.`);
    }

    const adapter: ExchangeAdapter = new this.EXCHANGE_ADAPTER[symbol];
    return (await adapter.getTicker()).getPrice();
  }
}