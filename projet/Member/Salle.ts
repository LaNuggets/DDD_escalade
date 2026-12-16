export default class Salle {
    private readonly maximumClimbers: number;
    private currentClimbers = 0;

    public constructor(maximumClimbers: number) {
        if (!Number.isInteger(maximumClimbers) || maximumClimbers < 0) {
            throw new RangeError("Maximum climbers must be a non-negative integer");
        }
        this.maximumClimbers = maximumClimbers;
    }

    public capacity(): number {
        return this.maximumClimbers;
    }

    public climbersCount(): number {
        return this.currentClimbers;
    }

    public enter(): boolean {
        if (this.currentClimbers >= this.maximumClimbers) {
            return false;
        }
        this.currentClimbers += 1;
        return true;
    }

    public leave(): boolean {
        if (this.currentClimbers === 0) {
            return false;
        }
        this.currentClimbers -= 1;
        return true;
    }
}
