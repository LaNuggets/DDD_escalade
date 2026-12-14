export default class BoulderUuid {
  public readonly value: string;

  public constructor(value: string) {
    if (typeof value !== "string" || value.trim().length === 0) {
      throw new TypeError("BoulderUuid cannot be empty");
    }
    this.value = value;
  }

  public static generate(): BoulderUuid {
    return new BoulderUuid(globalThis.crypto.randomUUID());
  }

  public equals(other: BoulderUuid): boolean {
    return this.value === other.value;
  }
}