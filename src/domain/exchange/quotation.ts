export class Quotation {
  private gross: number;
  private buy: number;
  private sell: number;
  private taxPc: number;
  private tax: number = 0;

  public constructor(taxPc: number, gross: number) {
    this.gross = gross;
    this.taxPc = taxPc;
    this.calculateTax();
  }

  public getGross(): number {
    return this.gross;
  }

  public getBuy(): number {
    return this.buy;
  }

  public getSell(): number {
    return this.sell;
  }

  private calculateTax(): void {
    this.tax = (this.gross * (this.taxPc / 100));
    this.buy = +this.gross + +this.tax;
    this.sell = (this.gross - this.tax) * 1;
  }
}