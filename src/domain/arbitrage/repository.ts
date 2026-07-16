import { Arbitrage } from "@arbot/domain/arbitrage/arbitrage";

export interface Repository {
  save(arbitrage: Arbitrage): void; 
}