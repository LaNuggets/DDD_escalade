export class Valuation {
  public readonly value: string;

  public constructor(value: string) {
    const normalizedValue = typeof value === "string" ? value.trim() : "";
    if (normalizedValue.length === 0) {
      throw new TypeError("Valuation cannot be empty");
    }
    this.value = normalizedValue;
  }

  public equals(other: Valuation): boolean {
    return this.value === other.value;
  }
}