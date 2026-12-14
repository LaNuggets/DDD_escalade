import SectorUuid from "./SectorUuid";

export class Sector {
  private readonly _uuid: SectorUuid;

  public constructor(uuid: SectorUuid) {
    if (!(uuid instanceof SectorUuid)) {
      throw new TypeError("A sector UUID is required");
    }
    this._uuid = uuid;
  }

  public uuid(): SectorUuid {
    return this._uuid;
  }

  public equals(other: Sector): boolean {
    return this._uuid.equals(other._uuid);
  }
}