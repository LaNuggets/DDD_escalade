
export default class MemberUuid {
    public readonly uuid: string;

    public constructor(uuid: string) {
        if (typeof uuid !== "string" || uuid.trim().length === 0) {
            throw new TypeError("MemberUuid cannot be empty");
        }
        this.uuid = uuid;
    }

    public static generate(): MemberUuid {
        return new MemberUuid(globalThis.crypto.randomUUID());
    }

    public equals(other: MemberUuid): boolean {
        return this.uuid === other.uuid;
    }
}