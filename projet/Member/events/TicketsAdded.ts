import type TicketUuid from "../Ticket/TicketUuid";
import type MemberUuid from "../Member/MemberUuid";
import type { DomainEvent } from "../../shared/DomainEvent";

export default class TicketsAdded implements DomainEvent {
    public readonly occurredAt = new Date();
    public readonly ticketUuids: readonly TicketUuid[];

    public constructor(public readonly memberUuid: MemberUuid, ticketUuids: TicketUuid[]) {
        this.ticketUuids = [...ticketUuids];
    }
}