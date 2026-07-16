import { Exchange } from "@arbot/domain/account/exchange";
import { OperationOption } from "./operation-option";

export class Account {
  private id: string;
  private name: string;
  private email: string;
  private password: string;
  private operationOption: OperationOption | null;
  private exchanges: Exchange[] | null;

  public constructor(
    id: string,
    name: string,
    email: string,
    password: string,
    operationOption?: OperationOption,
    exchanges?: Exchange[]
  ) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.operationOption = operationOption;
    this.exchanges = exchanges;
  }

  public getId(): string {
    return this.id;
  }

  public getName(): string {
    return this.name;
  }

  public getEmail(): string {
    return this.email;
  }

  public getPassword(): string {
    return this.password;
  }

  public getExchanges(): Exchange[] {
    return this.exchanges;
  }

  public getOperationOption(): OperationOption {
    return this.operationOption;
  }
}