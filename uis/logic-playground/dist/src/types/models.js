export const regions = ["US", "UK"];
export const clinicLocations = [
    "Texas",
    "Florida",
    "Georgia",
    "Londres",
    "Mánchester",
];
export const outpatientServiceAreas = [
    "Atención primaria",
    "Consultas con especialistas",
    "Enfermedades crónicas",
    "Salud preventiva",
];
export const reservationChannels = [
    "Teléfono",
    "Llamada a recepción",
    "Plataforma en línea",
    "SMS",
    "Email",
    "App",
];
export const languages = ["Inglés", "Español"];
export const isPercentage = (value) => Number.isFinite(value) && value >= 0 && value <= 100;
export const isValidClinicLocation = (region, location) => (region === "US" &&
    (location === "Texas" ||
        location === "Florida" ||
        location === "Georgia")) ||
    (region === "UK" &&
        (location === "Londres" || location === "Mánchester"));
export const isValidReservationChannel = (region, channel) => channel === "Plataforma en línea" ||
    channel === "SMS" ||
    channel === "Email" ||
    channel === "App" ||
    (region === "US" && channel === "Teléfono") ||
    (region === "UK" && channel === "Llamada a recepción");
export const isValidDateRange = (start, end) => {
    const startTime = Date.parse(start);
    const endTime = Date.parse(end);
    return (Number.isFinite(startTime) &&
        Number.isFinite(endTime) &&
        startTime <= endTime);
};
export const isValidClinic = (clinic) => isValidClinicLocation(clinic.region, clinic.location);
export const isValidAppointmentRequest = (request) => isValidReservationChannel(request.region, request.channel) &&
    isValidDateRange(request.requestedAt, request.preferredDate);
export const isValidClinicMetricRecord = (record) => isValidDateRange(record.periodStart, record.periodEnd) &&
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
export const isValidComplianceRecord = (record) => isPercentage(record.riskScore) &&
    Number.isFinite(Date.parse(record.occurredAt)) &&
    record.containsPatientClinicalData === false &&
    (record.region === "US"
        ? record.jurisdiction === "HIPAA"
        : record.jurisdiction === "UK GDPR");
