import type MemberUuid from "../Member/MemberUuid";
import type Member from "../Member/Member";
import type MemberRepository from "../Member/MemberRepository";

export default class InMemoryMemberRepository implements MemberRepository {
    private readonly members = new Map<string, Member>();

    public findByUuid(uuid: MemberUuid): Member | undefined {
        return this.members.get(uuid.uuid);
    }

    public save(member: Member): void {
        this.members.set(member.uuid().uuid, member);
    }
}