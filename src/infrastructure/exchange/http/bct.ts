import axios from "axios";
import { Adapter } from "@arbot/infrastructure/exchange/http/adapter";
import { Ticker } from "@arbot/infrastructure/exchange/http/ticker";

export class Bct implements Adapter {
  private readonly API_BASE_URL: string = 'https://api.bitcointrade.com.br/v3/public';

  public async getTicker(): Promise<Ticker> {
    try {
      const result: any = await axios.get(`${this.API_BASE_URL}/BRLBTC/ticker`);
      return new Ticker(result.data.data.last);
    } catch (error) {
      console.log('Get ticker failed', error);
    }
  }
}