import { OperationOption } from "@arbot/domain/account/operation-option";

it('shouldBuildOperationOptionAndValidateGetters', () => {
  const operationValue: number = 100;
  const minProfit: number = 10;

  const operationOption: OperationOption = new OperationOption(operationValue, minProfit);

  expect(operationOption.getOperationValue()).toEqual(operationValue);
  expect(operationOption.getMinProfit()).toEqual(minProfit);
});

it('shouldBuildOperationOptionWithoutValuesAndReturn1', () => {
   const operationOption: OperationOption = new OperationOption();

  expect(operationOption.getOperationValue()).toEqual(1);
  expect(operationOption.getMinProfit()).toEqual(1);
});