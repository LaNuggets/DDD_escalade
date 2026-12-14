import type MemberUuid from "../../Member/Member/MemberUuid";
import type Passport from "../Passport/Passport";
import type PassportRepository from "../Passport/PassportRepository";

export default class InMemoryPassportRepository implements PassportRepository {
    private readonly passports = new Map<string, Passport>();

    public findByMemberUuid(uuid: MemberUuid): Passport | undefined {
        return this.passports.get(uuid.uuid);
    }

    public save(passport: Passport): void {
        this.passports.set(passport.memberUuid().uuid, passport);
    }
}