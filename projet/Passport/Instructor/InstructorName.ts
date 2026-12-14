
export default class InstructorName {
    public readonly name: string;

    public constructor(name: string) {
        const normalizedName = typeof name === "string" ? name.trim() : "";
        if (normalizedName.length === 0) {
            throw new TypeError("InstructorName cannot be empty");
        }
        this.name = normalizedName;
    }

    public equals(other: InstructorName): boolean {
        return this.name === other.name;
    }
}