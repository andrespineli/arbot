import { Ticker } from "@arbot/infrastructure/exchange/http/ticker";

export interface Adapter {
  getTicker(): Promise<Ticker>;
}