import BookingUuid from "./BookingUuid";
import MemberUuid from "../../Member/Member/MemberUuid";

export default class Booking {
    private readonly _bookingUuid: BookingUuid;
    private readonly _date: Date;
    private readonly _hour: number;
    private readonly _memberUuid: MemberUuid;
    private readonly _reservationRequired: boolean;
    private readonly _online: boolean;

    public constructor(
        bookingUuid: BookingUuid,
        date: Date,
        hour: number,
        memberUuid: MemberUuid,
        reservationRequired: boolean = false,
        online: boolean = false,
    ) {
        if (!(bookingUuid instanceof BookingUuid)) {
            throw new TypeError("A booking identifier is required");
        }
        if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
            throw new TypeError("Booking date must be valid");
        }
        if (!Number.isInteger(hour) || hour < 0 || hour > 23) {
            throw new RangeError("Booking hour must be an integer between 0 and 23");
        }
        if (!(memberUuid instanceof MemberUuid)) {
            throw new TypeError("A member identifier is required");
        }
        this._bookingUuid = bookingUuid;
        this._date = new Date(date.getTime());
        this._hour = hour;
        this._memberUuid = memberUuid;
        this._reservationRequired = reservationRequired;
        this._online = online;
    }

    public bookingUuid(): BookingUuid {
        return this._bookingUuid;
    }

    public date(): Date {
        return new Date(this._date.getTime());
    }

    public hour(): number {
        return this._hour;
    }

    public memberUuid(): MemberUuid {
        return this._memberUuid;
    }

    public reservationRequired(): boolean {
        return this._reservationRequired;
    }

    public isOnline(): boolean {
        return this._online;
    }

    public equals(other: Booking): boolean {
        return this._bookingUuid.equals(other._bookingUuid);
    }
}