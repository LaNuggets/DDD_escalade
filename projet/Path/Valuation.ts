export class Valuation {
  public readonly value: string;
  private static readonly grades = [
    "4a", "4b", "4c",
    "5a", "5b", "5c",
    "6a", "6b", "6c",
    "7a", "7b", "7c",
    "8a",
  ];

  public constructor(value: string) {
    const normalizedValue = typeof value === "string" ? value.trim() : "";
    if (!Valuation.grades.includes(normalizedValue)) {
      throw new TypeError("Valuation must be between 4a and 8a");
    }
    this.value = normalizedValue;
  }

  public equals(other: Valuation): boolean {
    return this.value === other.value;
  }
}