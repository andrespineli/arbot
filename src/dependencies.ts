import { MongoDB } from "@arbot/infrastructure/shared/database/driver/mongodb";
import { Container } from "@arbot/container";
import { Operator } from "@arbot/application/operator";
import { Repository as ArbitrageRepository } from "@arbot/infrastructure/arbitrage/database/repository";
import { Repository as ExchangeRepository } from "@arbot/infrastructure/exchange/database/repository";
import { Repository as AccountRepository } from "@arbot/infrastructure/account/database/repository";
import { RegisterServiceImpl as ExchangeRegisterService } from "@arbot/application/exchange/register-service-impl";
import { RegisterServiceImpl as AccountRegisterService } from "@arbot/application/account/register-service-impl";
import { Register as AccountRegisterAction } from "@arbot/infrastructure/shared/http/action/account/register";
import { Register as ExchangeRegisterAction } from "@arbot/infrastructure/shared/http/action/exchange/register";
import { RegisterSchema as AccountRegisterSchema } from "@arbot/infrastructure/shared/http/action/account/register-schema";
import { RegisterSchema as ExchangeRegisterSchema } from "@arbot/infrastructure/shared/http/action/exchange/register-schema";

export class Dependencies {
  private static readonly DEPENDENCIES = {
    'Database': () => {
      return new MongoDB(process.env.DB_URI);
    },

    'ExchangeRepository': () => {
      return new ExchangeRepository();
    },

    'AccountRepository': () => {
      return new AccountRepository();
    },

    'ArbitrageRepository': () => {
      return new ArbitrageRepository;
    },

    'ExchangeRegisterService': () => {
      return new ExchangeRegisterService(Dependencies.get('ExchangeRepository'));
    },

    'AccountRegisterService': () => {
      return new AccountRegisterService(Dependencies.get('AccountRepository'));
    },

    'AccountRegisterSchema': () => {
      return new AccountRegisterSchema();
    },

    'ExchangeRegisterSchema': () => {
      return new ExchangeRegisterSchema();
    },

    'AccountRegisterAction': () => {
      return new AccountRegisterAction(
        Dependencies.get('AccountRegisterSchema'),
        Dependencies.get('AccountRegisterService')
      );
    },

    'ExchangeRegisterAction': () => {
      return new ExchangeRegisterAction(
        Dependencies.get('ExchangeRegisterSchema'),
        Dependencies.get('ExchangeRegisterService')
      );
    },

    'Operator': () => {
      return new Operator(
        Dependencies.get('ExchangeRepository'),
        Dependencies.get('ArbitrageRepository'),
        Dependencies.get('AccountRepository')
      );
    }
  }

  private static container: Container;

  public static get(name: string, singleton: boolean = false) {
    if (!this.container) {
      this.container = new Container(this.DEPENDENCIES);
    }
    return singleton
      ? this.container.dependencyAsSingleton(name)
      : this.container.dependency(name);
  }
}