import { formatCurrency } from "../../javascript-amazon-project/scripts/utils/money.js";

describe("test suite : format currency", () => {
  it("converts cents into dollar", () => {
    expect(formatCurrency(2095)).toEqual("20.95");
  });

  it("works with 0", () => {
    expect(formatCurrency(0)).toEqual("0.00");
  });

  it("rounds up to the nearest cent", () => {
    expect(formatCurrency(2000.5)).toEqual("20.01");
  });

  it('rounds down to the nearest cent',() => {
    expect(formatCurrency(2000.4)).toEqual('20.00')
  });

  it('test formatCurrency with negative number',()=>{
    expect(formatCurrency(-1000.51)).toEqual('-10.01')
  })

});
