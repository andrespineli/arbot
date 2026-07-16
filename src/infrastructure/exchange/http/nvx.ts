import axios from "axios";
import { Adapter } from "@arbot/infrastructure/exchange/http/adapter";
import { Ticker } from "@arbot/infrastructure/exchange/http/ticker";

export class Nvx implements Adapter {
  private readonly API_BASE_URL: string = 'https://api.novadax.com/v1/market';

  public async getTicker(): Promise<Ticker> {
    try {
      const result: any = await axios.get(`${this.API_BASE_URL}/ticker?symbol=BTC_BRL`);
      return new Ticker(result.data.data.lastPrice);
    } catch (error) {
      console.log('Get ticker failed', error);
    }
  }
}


