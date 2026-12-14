import type MemberUuid from "../../Member/Member/MemberUuid";
import type PassportUuid from "./PassportUuid";
import type { DomainEvent } from "../../shared/DomainEvent";

export default class PassportIssued implements DomainEvent {
    public readonly occurredAt = new Date();

    public constructor(
        public readonly passportUuid: PassportUuid,
        public readonly memberUuid: MemberUuid,
    ) {}
}