import { Exchange } from "@arbot/domain/exchange/exchange";
import { Exchange as ExchangeDTO } from "@arbot/application/exchange/exchange";
import { RegisterService } from "@arbot/application/exchange/register-service";
import { Repository as ExchangeRepository } from "@arbot/domain/exchange/repository";
import { v4 as uuidv4 } from 'uuid';

export class RegisterServiceImpl implements RegisterService {
  private repository: ExchangeRepository;

  public constructor(repository: ExchangeRepository) {
    this.repository = repository;
  }

  public async execute(exchange: ExchangeDTO): Promise<Exchange> {
    if (await this.repository.findBySymbol(exchange.getSymbol())) {
      throw new Error(`\"symbol\" ${exchange.getSymbol()} already exists.`);
    }

    return this.repository.save(this.buildExchange(exchange));
  }

  private buildExchange(exchange: ExchangeDTO): Exchange {
    return new Exchange(
      uuidv4(),
      exchange.getName(),
      exchange.getSymbol(),
      parseFloat(exchange.getTax())
    );
  }
}