export default class BookingUuid {
    public readonly value: string;

    public constructor(value: string) {
        if (typeof value !== "string" || value.trim().length === 0) {
            throw new TypeError("BookingUuid cannot be empty");
        }
        this.value = value;
    }

    public static generate(): BookingUuid {
        return new BookingUuid(globalThis.crypto.randomUUID());
    }

    public equals(other: BookingUuid): boolean {
        return this.value === other.value;
    }
}