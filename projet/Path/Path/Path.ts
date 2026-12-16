import PathUuid from "./PathUuid";
import { Valuation } from "../Valuation";

export default class Path {
	private readonly _uuid: PathUuid;
	private readonly _valuation: Valuation;
	private readonly _color: string | null;
	private readonly _openingDate: Date | null;
	private readonly _passportRequired: boolean;

	public constructor(
		uuid: PathUuid,
		valuation: Valuation,
		color: string | null = null,
		openingDate: Date | null = null,
		passportRequired: boolean = false,
	) {
		if (!(uuid instanceof PathUuid) || !(valuation instanceof Valuation)) {
			throw new TypeError("A path UUID and valuation are required");
		}
		if (color !== null && (typeof color !== "string" || color.trim().length === 0)) {
			throw new TypeError("Path color cannot be empty");
		}
		if (openingDate !== null && (!(openingDate instanceof Date) || Number.isNaN(openingDate.getTime()))) {
			throw new TypeError("Opening date must be valid");
		}
		this._uuid = uuid;
		this._valuation = valuation;
		this._color = color === null ? null : color.trim();
		this._openingDate = openingDate === null ? null : new Date(openingDate.getTime());
		this._passportRequired = passportRequired;
	}

	public uuid(): PathUuid {
		return this._uuid;
	}

	public valuation(): Valuation {
		return this._valuation;
	}

	public color(): string | null {
		return this._color;
	}

	public openingDate(): Date | null {
		return this._openingDate === null ? null : new Date(this._openingDate.getTime());
	}

	public passportRequired(): boolean {
		return this._passportRequired;
	}

	public equals(other: Path): boolean {
		return this._uuid.equals(other._uuid);
	}
}
