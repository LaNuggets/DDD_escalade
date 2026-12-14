

export default class BookingUuid {
    public readonly uuid: string;

    public constructor(uuid: string) {
        if (typeof uuid !== "string" || uuid.trim().length === 0) {
            throw new TypeError("BookingUuid cannot be empty");
        }
        this.uuid = uuid;
    }

    public static generate(): BookingUuid {
        return new BookingUuid(globalThis.crypto.randomUUID());
    }

    public equals(other: BookingUuid): boolean {
        return this.uuid === other.uuid;
    }
}