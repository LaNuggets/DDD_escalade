export default class WallUuid {
  public readonly value: string;

  public constructor(value: string) {
    if (typeof value !== "string" || value.trim().length === 0) {
      throw new TypeError("WallUuid cannot be empty");
    }
    this.value = value;
  }

  public static generate(): WallUuid {
    return new WallUuid(globalThis.crypto.randomUUID());
  }

  public equals(other: WallUuid): boolean {
    return this.value === other.value;
  }
}