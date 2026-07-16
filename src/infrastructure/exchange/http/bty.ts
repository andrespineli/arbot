import axios from "axios";
import { Adapter } from "@arbot/infrastructure/exchange/http/adapter";
import { Ticker } from "@arbot/infrastructure/exchange/http/ticker";

export class Bty implements Adapter {
  private readonly API_BASE_URL: string = 'https://back.bitcointoyou.com/API';

  public async getTicker(): Promise<Ticker> {
    try {
      const result: any = await axios.get(`${this.API_BASE_URL}/ticker?pair=BTC_BRLC`);
      return new Ticker(result.data.summary.last);
    } catch (error) {
      console.log('Get ticker failed', error);
    }
  }
}
