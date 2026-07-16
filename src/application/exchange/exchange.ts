export class Exchange {
  private name: string;
  private symbol: string;
  private tax: string;

  private constructor(name: string, symbol: string, tax: string) {
    this.name = name;
    this.symbol = symbol;
    this.tax = tax;
  }

  public static build(data: any): Exchange {
    return new Exchange(data.name, data.symbol, data.tax);
  }

  public getName(): string {
    return this.name;
  }

  public getSymbol(): string {
    return this.symbol;
  }

  public getTax(): string {
    return this.tax;
  }
}