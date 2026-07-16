import axios from "axios";
import { Adapter } from "@arbot/infrastructure/exchange/http/adapter";
import { Ticker } from "@arbot/infrastructure/exchange/http/ticker";

export class Mbt implements Adapter {
  private readonly API_BASE_URL: string = 'https://www.mercadobitcoin.net/api';

  public async getTicker(): Promise<Ticker> {
    try {
      const result: any = await axios.get(`${this.API_BASE_URL}/BTC/ticker`);
      return new Ticker(result.data.ticker.last);
    } catch (error) {
      console.log('Get ticker failed', error);
    }
  }
}