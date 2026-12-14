
export default class ExamenUuid {
    public readonly uuid: string;

    public constructor(uuid: string) {
        if (typeof uuid !== "string" || uuid.trim().length === 0) {
            throw new TypeError("ExamenUuid cannot be empty");
        }
        this.uuid = uuid;
    }

    public static generate(): ExamenUuid {
        return new ExamenUuid(globalThis.crypto.randomUUID());
    }

    public equals(other: ExamenUuid): boolean {
        return this.uuid === other.uuid;
    }
}