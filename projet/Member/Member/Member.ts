import Booking from "../Booking/Booking";
import BookingUuid from "../Booking/BookingUuid";
import MemberUuid from "./MemberUuid";
import Ticket from "../Ticket/Ticket";
import TicketUuid from "../Ticket/TicketUuid";

export default class Member {
    private readonly memberUuid: MemberUuid;
    private readonly firstName: string;
    private readonly lastName: string;
    private readonly bookings: Booking[] = [];
    private readonly tickets: Ticket[] = [];

    public constructor(memberUuid: MemberUuid, firstName: string, lastName: string) {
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
    }

    public AddTicket(number: number): void {
        if (!Number.isInteger(number) || number < 0) {
            throw new RangeError("Ticket quantity must be a non-negative integer");
        }
        for (let index = 0; index < number; index++) {
            this.tickets.push(new Ticket(TicketUuid.generate()));
        }
    }

    public ComposeTicket(): void {
        for (const ticket of this.tickets) {
            if (!ticket.isComposed() && !ticket.isExpired() && ticket.compose()) {
                break;
            }
        }
    }

    public equals(other: Member): boolean {
        return this.memberUuid.equals(other.memberUuid);
    }
}