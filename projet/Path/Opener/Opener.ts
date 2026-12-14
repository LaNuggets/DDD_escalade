import OpenerUuid from "./OpenerUuid";

export class Opener {
  private readonly _uuid: OpenerUuid;

  public constructor(uuid: OpenerUuid) {
    if (!(uuid instanceof OpenerUuid)) {
      throw new TypeError("An opener UUID is required");
    }
    this._uuid = uuid;
  }

  public uuid(): OpenerUuid {
    return this._uuid;
  }

  public equals(other: Opener): boolean {
    return this._uuid.equals(other._uuid);
  }
}