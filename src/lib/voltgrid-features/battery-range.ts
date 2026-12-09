// VoltGrid - Add EV battery range estimates
// Domain: Vehicles
// Reusable TypeScript feature foundation.

export interface BatteryRangeInput {
  [key: string]: unknown;
}

export interface BatteryRangeValidation {
  valid: boolean;
  completeness: number;
  providedFields: string[];
  missingFields: string[];
  errors: string[];
}

export const BatteryRangeRequiredFields = [
  "batteryCapacity", "currentCharge", "efficiency"
] as const;

function hasValue(value: unknown): boolean {
  if (value === null || value === undefined) return false;

  if (typeof value === "string") {
    return value.trim().length > 0;
  }

  if (typeof value === "number") {
    return Number.isFinite(value);
  }

  if (Array.isArray(value)) {
    return value.length > 0;
  }

  if (typeof value === "object") {
    return Object.keys(value as object).length > 0;
  }

  return typeof value === "boolean";
}

export function validateBatteryRange(
  input: BatteryRangeInput
): BatteryRangeValidation {
  const providedFields = BatteryRangeRequiredFields.filter(
    (field) => hasValue(input[field])
  );

  const missingFields = BatteryRangeRequiredFields.filter(
    (field) => !hasValue(input[field])
  );

  const total = BatteryRangeRequiredFields.length;

  const completeness = total === 0
    ? 100
    : Math.round((providedFields.length / total) * 100);

  return {
    valid: missingFields.length === 0,
    completeness,
    providedFields: [...providedFields],
    missingFields: [...missingFields],
    errors: missingFields.map(
      (field) => "Missing required field: " + field
    ),
  };
}
