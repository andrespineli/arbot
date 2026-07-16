export class Ticker {
  private price: number;

  public constructor(price: number) {
    this.price = price;
  }

  public getPrice(): number {
    return this.price;
  }
}