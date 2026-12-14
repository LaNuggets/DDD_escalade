import WallUuid from "./WallUuid";

export class Wall {
  private readonly _uuid: WallUuid;

  public constructor(uuid: WallUuid) {
    if (!(uuid instanceof WallUuid)) {
      throw new TypeError("A wall UUID is required");
    }
    this._uuid = uuid;
  }

  public uuid(): WallUuid {
    return this._uuid;
  }

  public equals(other: Wall): boolean {
    return this._uuid.equals(other._uuid);
  }
}