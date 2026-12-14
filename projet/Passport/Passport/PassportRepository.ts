import type MemberUuid from "../../Member/Member/MemberUuid";
import type Passport from "./Passport";

export default interface PassportRepository {
    findByMemberUuid(uuid: MemberUuid): Passport | undefined;
    save(passport: Passport): void;
}