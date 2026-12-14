import BoulderUuid from "./BoulderUuid";

export class Boulder {
  private readonly _uuid: BoulderUuid;

  public constructor(uuid: BoulderUuid) {
    if (!(uuid instanceof BoulderUuid)) {
      throw new TypeError("A boulder UUID is required");
    }
    this._uuid = uuid;
  }

  public uuid(): BoulderUuid {
    return this._uuid;
  }

  public equals(other: Boulder): boolean {
    return this._uuid.equals(other._uuid);
  }
}