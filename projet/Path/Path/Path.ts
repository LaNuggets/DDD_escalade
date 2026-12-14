import PathUuid from "./PathUuid";
import { Valuation } from "../Valuation";

export default class Path {
	private readonly _uuid: PathUuid;
	private readonly _valuation: Valuation;

	public constructor(uuid: PathUuid, valuation: Valuation) {
		if (!(uuid instanceof PathUuid) || !(valuation instanceof Valuation)) {
			throw new TypeError("A path UUID and valuation are required");
		}
		this._uuid = uuid;
		this._valuation = valuation;
	}

	public uuid(): PathUuid {
		return this._uuid;
	}

	public valuation(): Valuation {
		return this._valuation;
	}

	public equals(other: Path): boolean {
		return this._uuid.equals(other._uuid);
	}
}
