


export default class PassportUuid {
    public readonly uuid: string;

    public constructor(uuid: string) {
        if (typeof uuid !== "string" || uuid.trim().length === 0) {
            throw new TypeError("PassportUuid cannot be empty");
        }
        this.uuid = uuid;
    }

    public static generate(): PassportUuid {
        return new PassportUuid(globalThis.crypto.randomUUID());
    }

    public equals(other: PassportUuid): boolean {
        return this.uuid === other.uuid;
    }
}