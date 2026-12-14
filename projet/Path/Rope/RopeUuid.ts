export default class RopeUuid {
    public readonly value: string;

    private constructor(value: string) {
        if (typeof value !== "string" || value.trim().length === 0) {
            throw new TypeError("RopeUuid cannot be empty");
        }
        this.value = value;
    }

    public static generate(): RopeUuid {
        return new RopeUuid(globalThis.crypto.randomUUID());
    }

    public equals(other: RopeUuid): boolean {
        return this.value === other.value;
    }
}