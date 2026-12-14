import PassportUuid from "./PassportUuid";
import MemberUuid from "../../Member/Member/MemberUuid";


export default class Passport {
    private readonly _passportUuid: PassportUuid;
    private readonly _memberUuid: MemberUuid;

    public constructor(passportUuid: PassportUuid, memberUuid: MemberUuid) {
        if (!(passportUuid instanceof PassportUuid)) {
            throw new TypeError("A passport identifier is required");
        }
        if (!(memberUuid instanceof MemberUuid)) {
            throw new TypeError("A member identifier is required");
        }
        this._passportUuid = passportUuid;
        this._memberUuid = memberUuid;
    }

    public passportUuid(): PassportUuid {
        return this._passportUuid;
    }

    public memberUuid(): MemberUuid {
        return this._memberUuid;
    }

    public equals(other: Passport): boolean {
        return this._passportUuid.equals(other._passportUuid);
    }
}