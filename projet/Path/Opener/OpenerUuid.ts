export default class OpenerUuid {
  public readonly value: string;

  public constructor(value: string) {
    if (typeof value !== "string" || value.trim().length === 0) {
      throw new TypeError("OpenerUuid cannot be empty");
    }
    this.value = value;
  }

  public static generate(): OpenerUuid {
    return new OpenerUuid(globalThis.crypto.randomUUID());
  }

  public equals(other: OpenerUuid): boolean {
    return this.value === other.value;
  }
}