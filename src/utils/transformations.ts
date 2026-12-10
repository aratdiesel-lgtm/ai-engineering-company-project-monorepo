import type {
  AppointmentRequest,
  Clinic,
  ClinicMetricRecord,
  ComplianceRecord,
  Region,
  StaffMember,
} from "../types/models";

export type NumericSelector<T> = (item: T) => number;

export type CategorySelector<T, K extends PropertyKey> = (item: T) => K;

export interface NumericSummary {
  readonly total: number;
  readonly average: number;
  readonly minimum: number | undefined;
  readonly maximum: number | undefined;
  readonly count: number;
}

export const countItems = <T>(
  items: readonly T[],
): number => items.length;

export const countByCategory = <T, K extends PropertyKey>(
  items: readonly T[],
  getCategory: CategorySelector<T, K>,
): Map<K, number> => {
  const counts = new Map<K, number>();

  for (const item of items) {
    const category = getCategory(item);
    counts.set(category, (counts.get(category) ?? 0) + 1);
  }

  return counts;
};

export const sumValues = <T>(
  items: readonly T[],
  getValue: NumericSelector<T>,
): number =>
  items.reduce((total, item) => {
    const value = getValue(item);
    return Number.isFinite(value) ? total + value : total;
  }, 0);

export const averageValues = <T>(
  items: readonly T[],
  getValue: NumericSelector<T>,
): number => {
  if (items.length === 0) {
    return 0;
  }

  const validValues = items
    .map(getValue)
    .filter((value) => Number.isFinite(value));

  if (validValues.length === 0) {
    return 0;
  }

  return validValues.reduce((total, value) => total + value, 0) /
    validValues.length;
};

export const maximumValue = <T>(
  items: readonly T[],
  getValue: NumericSelector<T>,
): number | undefined => {
  const validValues = items
    .map(getValue)
    .filter((value) => Number.isFinite(value));

  return validValues.length === 0
    ? undefined
    : Math.max(...validValues);
};

export const minimumValue = <T>(
  items: readonly T[],
  getValue: NumericSelector<T>,
): number | undefined => {
  const validValues = items
    .map(getValue)
    .filter((value) => Number.isFinite(value));

  return validValues.length === 0
    ? undefined
    : Math.min(...validValues);
};

export const summarizeValues = <T>(
  items: readonly T[],
  getValue: NumericSelector<T>,
): NumericSummary => {
  const validValues = items
    .map(getValue)
    .filter((value) => Number.isFinite(value));

  if (validValues.length === 0) {
    return {
      total: 0,
      average: 0,
      minimum: undefined,
      maximum: undefined,
      count: 0,
    };
  }

  const total = validValues.reduce((sum, value) => sum + value, 0);

  return {
    total,
    average: total / validValues.length,
    minimum: Math.min(...validValues),
    maximum: Math.max(...validValues),
    count: validValues.length,
  };
};

export const countClinicsByRegion = (
  clinics: readonly Clinic[],
): Map<Region, number> =>
  countByCategory(clinics, (clinic) => clinic.region);

export const countClinicsByLocation = (
  clinics: readonly Clinic[],
): Map<Clinic["location"], number> =>
  countByCategory(clinics, (clinic) => clinic.location);

export const countAppointmentRequestsByChannel = (
  requests: readonly AppointmentRequest[],
): Map<AppointmentRequest["channel"], number> =>
  countByCategory(requests, (request) => request.channel);

export const countStaffByRole = (
  staff: readonly StaffMember[],
): Map<StaffMember["role"], number> =>
  countByCategory(staff, (member) => member.role);

export const countComplianceByJurisdiction = (
  records: readonly ComplianceRecord[],
): Map<ComplianceRecord["jurisdiction"], number> =>
  countByCategory(records, (record) => record.jurisdiction);

export const calculateNetworkNoShowRate = (
  records: readonly ClinicMetricRecord[],
): number => {
  const appointmentVolume = sumValues(
    records,
    (record) => record.appointmentVolume,
  );

  if (appointmentVolume === 0) {
    return 0;
  }

  const noShowCount = sumValues(records, (record) => record.noShowCount);
  return noShowCount / appointmentVolume * 100;
};

export const summarizeRevenueByRegion = (
  records: readonly ClinicMetricRecord[],
): Map<Region, NumericSummary> => {
  const recordsByRegion = new Map<Region, ClinicMetricRecord[]>();

  for (const record of records) {
    if (record.revenue === undefined || !Number.isFinite(record.revenue)) {
      continue;
    }

    const regionRecords = recordsByRegion.get(record.region);
    if (regionRecords === undefined) {
      recordsByRegion.set(record.region, [record]);
    } else {
      regionRecords.push(record);
    }
  }

  const revenueSummaryByRegion = new Map<Region, NumericSummary>();
  for (const [region, regionRecords] of recordsByRegion) {
    revenueSummaryByRegion.set(
      region,
      summarizeValues(
        regionRecords,
        (record) => record.revenue ?? Number.NaN,
      ),
    );
  }

  return revenueSummaryByRegion;
};

export const calculateAveragePatientSatisfaction = (
  records: readonly ClinicMetricRecord[],
): number | undefined => {
  const recordsWithScores = records.filter(
    (record) => record.patientSatisfactionScore !== undefined,
  );

  if (recordsWithScores.length === 0) {
    return undefined;
  }

  return averageValues(
    recordsWithScores,
    (record) => record.patientSatisfactionScore ?? Number.NaN,
  );
};
