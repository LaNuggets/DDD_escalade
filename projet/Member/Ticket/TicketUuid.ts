export default class TicketUuid {
    public readonly value: string;

    public constructor(value: string) {
        if (typeof value !== "string" || value.trim().length === 0) {
            throw new TypeError("TicketUuid cannot be empty");
        }
        this.value = value;
    }

    public static generate(): TicketUuid {
        return new TicketUuid(globalThis.crypto.randomUUID());
    }

    public equals(other: TicketUuid): boolean {
        return this.value === other.value;
    }
}