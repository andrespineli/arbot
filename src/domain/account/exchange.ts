export class Exchange {
  private symbol: string;

  public constructor(symbol: string) {
    this.symbol = symbol;
  }

  public getSymbol(): string {
    return this.symbol;
  }
}