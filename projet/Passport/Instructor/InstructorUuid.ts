
export default class InstructorUuid {
    public readonly uuid: string;

    public constructor(uuid: string) {
        if (typeof uuid !== "string" || uuid.trim().length === 0) {
            throw new TypeError("InstructorUuid cannot be empty");
        }
        this.uuid = uuid;
    }

    public static generate(): InstructorUuid {
        return new InstructorUuid(globalThis.crypto.randomUUID());
    }

    public equals(other: InstructorUuid): boolean {
        return this.uuid === other.uuid;
    }
}