export class OperationOption {
  private operationValue: number;
  private minProfit: number;

  private constructor(operationValue: number, minProfit: number) {
    this.operationValue = operationValue;
    this.minProfit = minProfit;
  }

  public static build(data: any): OperationOption | null {
    return data
      ? new OperationOption(data.operationValue, data.minProfit)
      : null;
  }

  public getOperationValue(): number {
    return this.operationValue;
  }

  public getMinProfit(): number {
    return this.minProfit;
  }
}