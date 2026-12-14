import { Month } from "../../shared/Month";
import { Age } from "../../shared/Age";
import RopeUuid from "./RopeUuid";

export default class Rope {
    private readonly ropeUuid: RopeUuid;
    private readonly lastChecked: Month;
    private readonly age: Age;
    private readonly isDamaged: boolean;

    private constructor(ropeUuid: RopeUuid, lastChecked: Month, age: Age, isDamaged: boolean) {
        this.ropeUuid = ropeUuid;
        this.lastChecked = lastChecked;
        this.age = age;
        this.isDamaged = isDamaged;
    }

    public static create(lastChecked: Month, age: Age): Rope {
        if (!Number.isInteger(lastChecked) || lastChecked < Month.January || lastChecked > Month.December) {
            throw new RangeError("Last checked month is invalid");
        }
        if (!(age instanceof Age)) {
            throw new TypeError("Rope age is required");
        }
        return new Rope(RopeUuid.generate(), lastChecked, age, false);
    }

    public uuid(): RopeUuid {
        return this.ropeUuid;
    }

    public lastCheckedMonth(): Month {
        return this.lastChecked;
    }

    public ropeAge(): Age {
        return this.age;
    }

    public damaged(): boolean {
        return this.isDamaged;
    }

    public equals(other: Rope): boolean {
        return this.ropeUuid.equals(other.ropeUuid);
    }
}