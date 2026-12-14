import type BookingUuid from "../Booking/BookingUuid";
import type MemberUuid from "../Member/MemberUuid";
import type { DomainEvent } from "../../shared/DomainEvent";

export default class BookingAdded implements DomainEvent {
    public readonly occurredAt = new Date();
    public readonly bookingDate: Date;

    public constructor(
        public readonly memberUuid: MemberUuid,
        public readonly bookingUuid: BookingUuid,
        bookingDate: Date,
    ) {
        this.bookingDate = new Date(bookingDate.getTime());
    }
}