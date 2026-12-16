import SectorUuid from "./SectorUuid";

export class Sector {
  private readonly _uuid: SectorUuid;
  private dismantledAt: Date | null;

  public constructor(uuid: SectorUuid, dismantledAt: Date | null = null) {
    if (!(uuid instanceof SectorUuid)) {
      throw new TypeError("A sector UUID is required");
    }
    if (dismantledAt !== null && (!(dismantledAt instanceof Date) || Number.isNaN(dismantledAt.getTime()))) {
      throw new TypeError("Dismantling date must be valid");
    }
    this._uuid = uuid;
    this.dismantledAt = dismantledAt === null ? null : new Date(dismantledAt.getTime());
  }

  public uuid(): SectorUuid {
    return this._uuid;
  }

  public equals(other: Sector): boolean {
    return this._uuid.equals(other._uuid);
  }

  public lastDismantledAt(): Date | null {
    return this.dismantledAt === null ? null : new Date(this.dismantledAt.getTime());
  }

  public mustBeDismantledAt(at: Date): boolean {
    if (!(at instanceof Date) || Number.isNaN(at.getTime())) {
      throw new TypeError("Dismantling date must be valid");
    }
    if (this.dismantledAt === null) {
      return true;
    }
    const sixWeeksInMilliseconds = 42 * 24 * 60 * 60 * 1000;
    return at.getTime() - this.dismantledAt.getTime() >= sixWeeksInMilliseconds;
  }

  public dismantle(at: Date): void {
    if (!(at instanceof Date) || Number.isNaN(at.getTime())) {
      throw new TypeError("Dismantling date must be valid");
    }
    this.dismantledAt = new Date(at.getTime());
  }
}