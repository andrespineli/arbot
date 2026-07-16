type Type = "sell" | "buy";

export class Operation {
  private type: Type;
  private exchange: string;
  private price: number;

  public constructor(type: Type, exchange: string, price: number) {
    this.type = type;
    this.exchange = exchange;
    this.price = price;
  }

  public getType(): Type {
    return this.type;
  }

  public getExchange(): string {
    return this.exchange;
  }

  public getPrice(): number {
    return this.price;
  }
}