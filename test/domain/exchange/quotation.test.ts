import { Quotation } from "@arbot/domain/exchange/quotation";

it('should build quotation and calcualte tax', () => {
  const taxPc = 0.5;
  const price = 100;

  const quotation = new Quotation(taxPc, price);

  const tax = (price * taxPc) / 100;

  expect(price).toEqual(quotation.getGross());
  expect(price + tax).toEqual(quotation.getBuy());
  expect(price - tax).toEqual(quotation.getSell());
});
