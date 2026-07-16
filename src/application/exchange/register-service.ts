import { Exchange } from "@arbot/domain/exchange/exchange";
import { Exchange as ExchangeDTO } from "@arbot/application/exchange/exchange";

export interface RegisterService {
  execute(exchange: ExchangeDTO): Promise<Exchange>;
}