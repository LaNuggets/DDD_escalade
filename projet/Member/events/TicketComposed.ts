import type MemberUuid from "../Member/MemberUuid";
import type TicketUuid from "../Ticket/TicketUuid";
import type { DomainEvent } from "../../shared/DomainEvent";

export default class TicketComposed implements DomainEvent {
    public readonly occurredAt: Date;

    public constructor(
        public readonly memberUuid: MemberUuid,
        public readonly ticketUuid: TicketUuid,
        occurredAt: Date,
    ) {
        this.occurredAt = new Date(occurredAt.getTime());
    }
}