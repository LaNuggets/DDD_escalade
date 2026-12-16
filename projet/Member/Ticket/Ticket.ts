
import TicketUuid from "./TicketUuid";
import { TicketType } from "./TicketType";

export default class Ticket {
    private readonly ticketUuid: TicketUuid;
    private readonly buyDate: Date;
    private readonly limitDate: Date;
    private readonly ticketType: TicketType;
    private remainingEntries: number;
    private composeDate: Date | null = null;
    private expired = false;

    public constructor(ticketUuid: TicketUuid, ticketType: TicketType = TicketType.SingleEntry) {
        if (!(ticketUuid instanceof TicketUuid)) {
            throw new TypeError("A ticket UUID is required");
        }
        if (!Object.values(TicketType).includes(ticketType)) {
            throw new TypeError("A valid ticket type is required");
        }
        this.ticketUuid = ticketUuid;
        this.ticketType = ticketType;
        this.remainingEntries = ticketType === TicketType.TenEntryCard ? 10 : 1;
        this.buyDate = new Date();
        this.limitDate = new Date(this.buyDate.getTime());
        this.limitDate.setDate(this.limitDate.getDate() + 360);
    }

    public uuid(): TicketUuid {
        return this.ticketUuid;
    }

    public purchaseDate(): Date {
        return new Date(this.buyDate.getTime());
    }

    public expirationDate(): Date {
        return new Date(this.limitDate.getTime());
    }

    public compositionDate(): Date | null {
        return this.composeDate === null ? null : new Date(this.composeDate.getTime());
    }

    public isComposed(): boolean {
        return this.composeDate !== null;
    }

    public isExpired(): boolean {
        return this.expired;
    }

    public type(): TicketType {
        return this.ticketType;
    }

    public entriesRemaining(): number {
        return this.remainingEntries;
    }

    public consumeEntry(): boolean {
        if (this.remainingEntries === 0 || this.expired) {
            return false;
        }
        this.remainingEntries -= 1;
        return true;
    }

    public equals(other: Ticket): boolean {
        return this.ticketUuid.equals(other.ticketUuid);
    }

    public compose(at: Date = new Date()): boolean {
        if (!(at instanceof Date) || Number.isNaN(at.getTime())) {
            throw new TypeError("Composition date must be valid");
        }
        if (this.composeDate !== null || this.expired) {
            return false;
        }
        if (at.getTime() > this.limitDate.getTime()) {
            this.expired = true;
            return false;
        }
        this.composeDate = new Date(at.getTime());
        return true;
    }
}