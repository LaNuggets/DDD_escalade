export default class SectorUuid {
  public readonly value: string;

  public constructor(value: string) {
    if (typeof value !== "string" || value.trim().length === 0) {
      throw new TypeError("SectorUuid cannot be empty");
    }
    this.value = value;
  }

  public static generate(): SectorUuid {
    return new SectorUuid(globalThis.crypto.randomUUID());
  }

  public equals(other: SectorUuid): boolean {
    return this.value === other.value;
  }
}