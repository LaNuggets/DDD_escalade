export default class PathUuid {
    public readonly value: string;

    public constructor(value: string) {
        if (typeof value !== "string" || value.trim().length === 0) {
            throw new TypeError("PathUuid cannot be empty");
        }
        this.value = value;
    }

    public static generate(): PathUuid {
        return new PathUuid(globalThis.crypto.randomUUID());
    }

    public equals(other: PathUuid): boolean {
        return this.value === other.value;
    }
}