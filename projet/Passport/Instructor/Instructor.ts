import InstructorName from "./InstructorName";
import InstructorUuid from "./InstructorUuid";


export default class Instructor {
    private readonly _instructorUuid: InstructorUuid;
    private _name: InstructorName;

    public constructor(instructorUuid: InstructorUuid, name: InstructorName) {
        if (!(instructorUuid instanceof InstructorUuid)) {
            throw new TypeError("An instructor identifier is required");
        }
        if (!(name instanceof InstructorName)) {
            throw new TypeError("An instructor name is required");
        }
        this._instructorUuid = instructorUuid;
        this._name = name;
    }

    public instructorUuid(): InstructorUuid {
        return this._instructorUuid;
    }

    public name(): InstructorName {
        return this._name;
    }

    public equals(other: Instructor): boolean {
        return this._instructorUuid.equals(other._instructorUuid);
    }
}