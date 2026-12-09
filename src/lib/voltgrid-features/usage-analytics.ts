// VoltGrid - Add charging usage analytics calculations
// Domain: Analytics
// Reusable TypeScript feature foundation.

export interface UsageAnalyticsInput {
  [key: string]: unknown;
}

export interface UsageAnalyticsValidation {
  valid: boolean;
  completeness: number;
  providedFields: string[];
  missingFields: string[];
  errors: string[];
}

export const UsageAnalyticsRequiredFields = [
  "sessionCount", "totalEnergy", "totalRevenue"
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

export function validateUsageAnalytics(
  input: UsageAnalyticsInput
): UsageAnalyticsValidation {
  const providedFields = UsageAnalyticsRequiredFields.filter(
    (field) => hasValue(input[field])
  );

  const missingFields = UsageAnalyticsRequiredFields.filter(
    (field) => !hasValue(input[field])
  );

  const total = UsageAnalyticsRequiredFields.length;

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
