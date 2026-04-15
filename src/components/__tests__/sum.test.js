import { sum } from "../sum";

describe("sum function", () => {

  test("should return sum of two numbers", () => {
    expect(sum(3, 4)).toBe(7);
  });

});