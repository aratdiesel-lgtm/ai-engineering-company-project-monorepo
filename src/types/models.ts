export type Region = "US" | "UK";

export type ClinicLocation =
  | "Texas"
  | "Florida"
  | "Georgia"
  | "Londres"
  | "Mánchester";

export type OutpatientServiceArea =
  | "Atención primaria"
  | "Consultas con especialistas"
  | "Enfermedades crónicas"
  | "Salud preventiva";

export type ReservationChannel =
  | "Teléfono"
  | "Llamada a recepción"
  | "Plataforma en línea"
  | "SMS"
  | "Email"
  | "App";

export type Language = "Inglés" | "Español";

export type ComplianceJurisdiction = "HIPAA" | "UK GDPR";

export type ComplianceEventType =
  | "Acceso a datos"
  | "Solicitud de datos"
  | "Pista de auditoría"
  | "Posible infracción";

export type NoShowRisk = "Bajo" | "Alto";

export interface Clinic {
  readonly id: string;
  readonly name: string;
  readonly region: Region;
  readonly location: ClinicLocation;
  readonly serviceAreas: readonly OutpatientServiceArea[];
  readonly languages: readonly Language[];
  readonly supportsSameDayAppointments: boolean;
  readonly supportsExtendedHours: boolean;
  readonly isOnlineBookingAvailable: boolean;
}

export interface AppointmentRequest {
  readonly id: string;
  readonly clinicId: string;
  readonly region: Region;
  readonly serviceArea: OutpatientServiceArea;
  readonly channel: ReservationChannel;
  readonly preferredLanguage: Language;
  readonly requestedAt: string;
  readonly preferredDate: string;
  readonly noShowRisk: NoShowRisk;
  readonly isReschedulingRequested: boolean;
}

export interface ClinicMetricRecord {
  readonly id: string;
  readonly clinicId: string;
  readonly region: Region;
  readonly periodStart: string;
  readonly periodEnd: string;
  readonly appointmentVolume: number;
  readonly noShowCount: number;
  readonly noShowRate: number;
  readonly claimRejectionCount?: number;
  readonly claimRejectionRate?: number;
  readonly revenue?: number;
  readonly patientSatisfactionScore?: number;
  readonly documentationMinutesPerDay?: number;
  readonly hiringDays?: number;
  readonly turnoverRate?: number;
  readonly absenceRate?: number;
}

export interface StaffMember {
  readonly id: string;
  readonly clinicId: string;
  readonly role:
    | "Médico"
    | "Enfermera"
    | "Personal de atención avanzada"
    | "Auxiliar"
    | "Administración"
    | "Tecnología";
  readonly region: Region;
  readonly languages: readonly Language[];
  readonly cmeHours?: number;
  readonly cmeExpirationDate?: string;
  readonly isClinical: boolean;
}

export interface ComplianceRecord {
  readonly id: string;
  readonly clinicId: string;
  readonly jurisdiction: ComplianceJurisdiction;
  readonly region: Region;
  readonly eventType: ComplianceEventType;
  readonly occurredAt: string;
  readonly sourceSystem: string;
  readonly isAuthorized: boolean;
  readonly auditTrailComplete: boolean;
  readonly riskScore: number;
  readonly containsPatientClinicalData: false;
}

export const regions: readonly Region[] = ["US", "UK"];

export const clinicLocations: readonly ClinicLocation[] = [
  "Texas",
  "Florida",
  "Georgia",
  "Londres",
  "Mánchester",
];

export const outpatientServiceAreas: readonly OutpatientServiceArea[] = [
  "Atención primaria",
  "Consultas con especialistas",
  "Enfermedades crónicas",
  "Salud preventiva",
];

export const reservationChannels: readonly ReservationChannel[] = [
  "Teléfono",
  "Llamada a recepción",
  "Plataforma en línea",
  "SMS",
  "Email",
  "App",
];

export const languages: readonly Language[] = ["Inglés", "Español"];

export const isPercentage = (value: number): boolean =>
  Number.isFinite(value) && value >= 0 && value <= 100;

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

export const isValidDateRange = (start: string, end: string): boolean => {
  const startTime = Date.parse(start);
  const endTime = Date.parse(end);

  return (
    Number.isFinite(startTime) &&
    Number.isFinite(endTime) &&
    startTime <= endTime
  );
};

export const isValidClinic = (clinic: Clinic): boolean =>
  isValidClinicLocation(clinic.region, clinic.location);

export const isValidAppointmentRequest = (
  request: AppointmentRequest,
): boolean =>
  isValidReservationChannel(request.region, request.channel) &&
  isValidDateRange(request.requestedAt, request.preferredDate);

export const isValidClinicMetricRecord = (
  record: ClinicMetricRecord,
): boolean =>
  isValidDateRange(record.periodStart, record.periodEnd) &&
  record.appointmentVolume >= 0 &&
  record.noShowCount >= 0 &&
  record.noShowCount <= record.appointmentVolume &&
  isPercentage(record.noShowRate) &&
  (record.claimRejectionRate === undefined ||
    isPercentage(record.claimRejectionRate)) &&
  (record.revenue === undefined || record.revenue >= 0) &&
  (record.patientSatisfactionScore === undefined ||
    isPercentage(record.patientSatisfactionScore)) &&
  (record.documentationMinutesPerDay === undefined ||
    record.documentationMinutesPerDay >= 0) &&
  (record.hiringDays === undefined || record.hiringDays >= 0) &&
  (record.turnoverRate === undefined ||
    isPercentage(record.turnoverRate)) &&
  (record.absenceRate === undefined || isPercentage(record.absenceRate));

export const isValidComplianceRecord = (
  record: ComplianceRecord,
): boolean =>
  isPercentage(record.riskScore) &&
  Number.isFinite(Date.parse(record.occurredAt)) &&
  record.containsPatientClinicalData === false &&
  (record.region === "US"
    ? record.jurisdiction === "HIPAA"
    : record.jurisdiction === "UK GDPR");
