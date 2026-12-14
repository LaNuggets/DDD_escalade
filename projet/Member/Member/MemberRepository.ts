import type MemberUuid from "./MemberUuid";
import type Member from "./Member";

export default interface MemberRepository {
    findByUuid(uuid: MemberUuid): Member | undefined;
    save(member: Member): void;
}