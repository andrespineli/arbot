export class OperationOption {
  private operationValue: number;
  private minProfit: number;

  public constructor(operationValue?: number, minProfit?: number) {
    this.operationValue = operationValue ? operationValue : 1;
    this.minProfit = minProfit ? minProfit : 1;
  }

  public getOperationValue(): number {
    return this.operationValue;
  }

  public getMinProfit(): number {
    return this.minProfit;
  }
}