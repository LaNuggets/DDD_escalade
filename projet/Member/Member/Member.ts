import Booking from "../Booking/Booking";
import BookingUuid from "../Booking/BookingUuid";
import MemberUuid from "./MemberUuid";
import Ticket from "../Ticket/Ticket";
import TicketUuid from "../Ticket/TicketUuid";
import { AggregateRoot } from "../../shared/AggregateRoot";
import MemberRegistered from "../events/MemberRegistered";
import BookingAdded from "../events/BookingAdded";
import TicketsAdded from "../events/TicketsAdded";
import TicketComposed from "../events/TicketComposed";

export default class Member extends AggregateRoot {
    private readonly memberUuid: MemberUuid;
    private readonly firstName: string;
    private readonly lastName: string;
    private readonly bookings: Booking[] = [];
    private readonly tickets: Ticket[] = [];

    public constructor(memberUuid: MemberUuid, firstName: string, lastName: string) {
        super();
        if (!(memberUuid instanceof MemberUuid)) {
            throw new TypeError("A member identifier is required");
        }
        const normalizedFirstName = firstName.trim();
        const normalizedLastName = lastName.trim();
        if (normalizedFirstName.length === 0 || normalizedLastName.length === 0) {
            throw new TypeError("Member first and last names cannot be empty");
        }
        this.memberUuid = memberUuid;
        this.firstName = normalizedFirstName;
        this.lastName = normalizedLastName;
        this.record(new MemberRegistered(memberUuid));
    }

    public uuid(): MemberUuid {
        return this.memberUuid;
    }

    public name(): { firstName: string; lastName: string } {
        return { firstName: this.firstName, lastName: this.lastName };
    }

    public bookingsList(): readonly Booking[] {
        return [...this.bookings];
    }

    public ticketsList(): readonly Ticket[] {
        return [...this.tickets];
    }

    public AddBooking(year: number, month: number, day: number, hour: number, minute: number): void {
        const newBooking = new Booking(BookingUuid.generate(), new Date(year, month, day, hour, minute));
        this.bookings.push(newBooking);
        this.record(new BookingAdded(this.memberUuid, newBooking.uuid(), newBooking.date()));
    }

    public AddTicket(number: number): void {
        if (!Number.isInteger(number) || number < 0) {
            throw new RangeError("Ticket quantity must be a non-negative integer");
        }
        const addedTickets: Ticket[] = [];
        for (let index = 0; index < number; index++) {
            const ticket = new Ticket(TicketUuid.generate());
            this.tickets.push(ticket);
            addedTickets.push(ticket);
        }
        if (addedTickets.length > 0) {
            this.record(new TicketsAdded(this.memberUuid, addedTickets.map((ticket) => ticket.uuid())));
        }
    }

    public ComposeTicket(): void {
        for (const ticket of this.tickets) {
            if (!ticket.isComposed() && !ticket.isExpired() && ticket.compose()) {
                this.record(new TicketComposed(this.memberUuid, ticket.uuid(), ticket.compositionDate()!));
                break;
            }
        }
    }

    public equals(other: Member): boolean {
        return this.memberUuid.equals(other.memberUuid);
    }
}