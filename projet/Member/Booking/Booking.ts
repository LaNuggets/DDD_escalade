
import BookingUuid from "./BookingUuid";

export default class Booking {
    private readonly bookingUuid: BookingUuid;
    private readonly bookingDate: Date;

    public constructor(bookingUuid: BookingUuid, bookingDate: Date) {
        if (!(bookingUuid instanceof BookingUuid)) {
            throw new TypeError("A booking UUID is required");
        }
        if (!(bookingDate instanceof Date) || Number.isNaN(bookingDate.getTime())) {
            throw new TypeError("Booking date must be valid");
        }
        this.bookingUuid = bookingUuid;
        this.bookingDate = new Date(bookingDate.getTime());
    }

    public uuid(): BookingUuid {
        return this.bookingUuid;
    }

    public date(): Date {
        return new Date(this.bookingDate.getTime());
    }

    public equals(other: Booking): boolean {
        return this.bookingUuid.equals(other.bookingUuid);
    }
}