// VoltGrid - Add charging station distance estimates
// Domain: Discovery
// Reusable TypeScript feature foundation.

export interface DistanceEstimatorInput {
  [key: string]: unknown;
}

export interface DistanceEstimatorValidation {
  valid: boolean;
  completeness: number;
  providedFields: string[];
  missingFields: string[];
  errors: string[];
}

export const DistanceEstimatorRequiredFields = [
  "originLatitude", "originLongitude", "stationLatitude", "stationLongitude"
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

export function validateDistanceEstimator(
  input: DistanceEstimatorInput
): DistanceEstimatorValidation {
  const providedFields = DistanceEstimatorRequiredFields.filter(
    (field) => hasValue(input[field])
  );

  const missingFields = DistanceEstimatorRequiredFields.filter(
    (field) => !hasValue(input[field])
  );

  const total = DistanceEstimatorRequiredFields.length;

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
