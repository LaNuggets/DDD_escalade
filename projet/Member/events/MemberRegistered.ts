import type MemberUuid from "../Member/MemberUuid";
import type { DomainEvent } from "../../shared/DomainEvent";

export default class MemberRegistered implements DomainEvent {
    public readonly occurredAt = new Date();

    public constructor(public readonly memberUuid: MemberUuid) {}
}