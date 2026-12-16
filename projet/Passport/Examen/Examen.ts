import MemberUuid from "../../Member/Member/MemberUuid";
import InstructorUuid from "../Instructor/InstructorUuid";
import ExamenUuid from "./ExamenUuid";


export default class Examen {
    private readonly _examenUuid: ExamenUuid;
    private readonly _instructorUuid: InstructorUuid;
    private readonly _memberUuid: MemberUuid;
    private passed = false;

    public constructor(examenUuid: ExamenUuid, instructorUuid: InstructorUuid, memberUuid: MemberUuid) {
        if (!(examenUuid instanceof ExamenUuid)) {
            throw new TypeError("An examen identifier is required");
        }
        if (!(instructorUuid instanceof InstructorUuid)) {
            throw new TypeError("An instructor identifier is required");
        }
        if (!(memberUuid instanceof MemberUuid)) {
            throw new TypeError("A member identifier is required");
        }
        this._examenUuid = examenUuid;
        this._instructorUuid = instructorUuid;
        this._memberUuid = memberUuid;
    }

    public examenUuid(): ExamenUuid {
        return this._examenUuid;
    }

    public instructorUuid(): InstructorUuid {
        return this._instructorUuid;
    }

    public memberUuid(): MemberUuid {
        return this._memberUuid;
    }

    public pass(): void {
        this.passed = true;
    }

    public isPassed(): boolean {
        return this.passed;
    }

    public equals(other: Examen): boolean {
        return this._examenUuid.equals(other._examenUuid);
    }
}