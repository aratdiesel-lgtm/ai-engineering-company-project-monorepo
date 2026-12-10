import type {
  AppointmentRequest,
  Clinic,
  ClinicLocation,
  ClinicMetricRecord,
  ComplianceRecord,
  Region,
  ReservationChannel,
  StaffMember,
} from "../types/models";

export const isNonEmptyString = (value: string): boolean =>
  value.trim().length > 0;

export const isPercentage = (value: number): boolean =>
  Number.isFinite(value) && value >= 0 && value <= 100;

export const isNonNegativeNumber = (value: number): boolean =>
  Number.isFinite(value) && value >= 0;

export const isFiniteNumber = (value: number): boolean =>
  Number.isFinite(value);

export const isValidDateString = (value: string): boolean =>
  isNonEmptyString(value) && Number.isFinite(Date.parse(value));

export const isValidDateRange = (
  startDate: string,
  endDate: string,
): boolean => {
  if (!isValidDateString(startDate) || !isValidDateString(endDate)) {
    return false;
  }

  return Date.parse(startDate) <= Date.parse(endDate);
};

export const isValidClinicLocation = (
  region: Region,
  location: ClinicLocation,
): boolean =>
  (region === "US" &&
    (location === "Texas" ||
      location === "Florida" ||
      location === "Georgia")) ||
  (region === "UK" &&
    (location === "Londres" || location === "Mánchester"));

export const isValidReservationChannel = (
  region: Region,
  channel: ReservationChannel,
): boolean =>
  channel === "Plataforma en línea" ||
  channel === "SMS" ||
  channel === "Email" ||
  channel === "App" ||
  (region === "US" && channel === "Teléfono") ||
  (region === "UK" && channel === "Llamada a recepción");

export const isValidClinic = (clinic: Clinic): boolean =>
  isNonEmptyString(clinic.id) &&
  isNonEmptyString(clinic.name) &&
  isValidClinicLocation(clinic.region, clinic.location);

export const isValidAppointmentRequest = (
  request: AppointmentRequest,
): boolean =>
  isNonEmptyString(request.id) &&
  isNonEmptyString(request.clinicId) &&
  isValidReservationChannel(request.region, request.channel) &&
  isValidDateString(request.requestedAt) &&
  isValidDateString(request.preferredDate) &&
  Date.parse(request.requestedAt) <= Date.parse(request.preferredDate);

export const isValidClinicMetricRecord = (
  record: ClinicMetricRecord,
): boolean =>
  isNonEmptyString(record.id) &&
  isNonEmptyString(record.clinicId) &&
  isValidDateRange(record.periodStart, record.periodEnd) &&
  isNonNegativeNumber(record.appointmentVolume) &&
  isNonNegativeNumber(record.noShowCount) &&
  record.noShowCount <= record.appointmentVolume &&
  isPercentage(record.noShowRate) &&
  (record.claimRejectionCount === undefined ||
    isNonNegativeNumber(record.claimRejectionCount)) &&
  (record.claimRejectionRate === undefined ||
    isPercentage(record.claimRejectionRate)) &&
  (record.revenue === undefined || isNonNegativeNumber(record.revenue)) &&
  (record.patientSatisfactionScore === undefined ||
    isFiniteNumber(record.patientSatisfactionScore)) &&
  (record.documentationMinutesPerDay === undefined ||
    isNonNegativeNumber(record.documentationMinutesPerDay)) &&
  (record.hiringDays === undefined ||
    isNonNegativeNumber(record.hiringDays)) &&
  (record.turnoverRate === undefined ||
    isPercentage(record.turnoverRate)) &&
  (record.absenceRate === undefined ||
    isPercentage(record.absenceRate));

export const isValidStaffMember = (
  staffMember: StaffMember,
): boolean =>
  isNonEmptyString(staffMember.id) &&
  isNonEmptyString(staffMember.clinicId) &&
  (staffMember.cmeHours === undefined ||
    isNonNegativeNumber(staffMember.cmeHours)) &&
  (staffMember.cmeExpirationDate === undefined ||
    isValidDateString(staffMember.cmeExpirationDate));

export const isValidComplianceRecord = (
  record: ComplianceRecord,
): boolean =>
  isNonEmptyString(record.id) &&
  isNonEmptyString(record.clinicId) &&
  isNonEmptyString(record.sourceSystem) &&
  isValidDateString(record.occurredAt) &&
  isPercentage(record.riskScore) &&
  record.containsPatientClinicalData === false &&
  (record.region === "US"
    ? record.jurisdiction === "HIPAA"
    : record.jurisdiction === "UK GDPR");
