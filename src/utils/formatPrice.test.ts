import { formatPrice } from "./formatPrice";

describe("formatPrice", () => {
  it("formatiert Cent als Euro", () => {
    expect(formatPrice(12999).replace(/\s/g, " ")).toBe("129,99 €");
  });
});
