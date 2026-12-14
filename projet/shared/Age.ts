export class Age
{
    private readonly years: number | null;
    private readonly hours: number | null;

    private constructor(years: number | null, hours: number | null)
    {
        this.years = years;
        this.hours = hours;
    }

    public static create(years: number | null, hours: number | null): Age {
        if (years === null && hours === null) {
            throw new TypeError("Age must contain years or hours");
        }
        if (years !== null && (!Number.isInteger(years) || years < 0)) {
            throw new RangeError("Age in years must be a non-negative integer");
        }
        if (hours !== null && (!Number.isFinite(hours) || hours < 0)) {
            throw new RangeError("Age in hours must be a non-negative number");
        }
        return new Age(years, hours);
    }

    public yearCount(): number | null {
        return this.years;
    }

    public hourCount(): number | null {
        return this.hours;
    }

    public equals(other: Age): boolean {
        return this.years === other.years && this.hours === other.hours;
    }
}