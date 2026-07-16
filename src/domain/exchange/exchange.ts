import { Quotation } from "@arbot/domain/exchange/quotation";

export class Exchange {
  private id: string;
  private name: string;
  private symbol: string;
  private tax: number;
  private quotation?: Quotation | null;

  public constructor(
    id: string,
    name: string,
    symbol: string,
    tax: number,
    quotation?: Quotation
  ) {
    this.id = id;
    this.name = name;
    this.symbol = symbol;
    this.quotation = quotation;
    this.tax = tax;
  }

  public getId(): string {
    return this.id;
  }

  public getName(): string {
    return this.name;
  }

  public getSymbol(): string {
    return this.symbol;
  }

  public getQuotation(): Quotation | null {
    return this.quotation;
  }

  public getTax(): number {
    return this.tax;
  }
}