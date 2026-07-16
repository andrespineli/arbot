import { Exchange } from "@arbot/domain/exchange/exchange";

export interface Repository {
  save(exchange: Exchange): Promise<Exchange>;
  findBySymbol(symbol: string): Promise<Exchange>;
  findAll(): Promise<Exchange[]>;
}