export const isNonEmptyString = (value) => value.trim().length > 0;
export const isPercentage = (value) => Number.isFinite(value) && value >= 0 && value <= 100;
export const isNonNegativeNumber = (value) => Number.isFinite(value) && value >= 0;
export const isValidDateString = (value) => isNonEmptyString(value) && Number.isFinite(Date.parse(value));
export const isValidDateRange = (startDate, endDate) => {
    if (!isValidDateString(startDate) || !isValidDateString(endDate)) {
        return false;
    }
    return Date.parse(startDate) <= Date.parse(endDate);
};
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
export const isValidClinic = (clinic) => isNonEmptyString(clinic.id) &&
    isNonEmptyString(clinic.name) &&
    isValidClinicLocation(clinic.region, clinic.location) &&
    clinic.serviceAreas.length <= 4 &&
    clinic.languages.length > 0;
export const isValidAppointmentRequest = (request) => isNonEmptyString(request.id) &&
    isNonEmptyString(request.clinicId) &&
    isValidReservationChannel(request.region, request.channel) &&
    isValidDateString(request.requestedAt) &&
    isValidDateString(request.preferredDate) &&
    Date.parse(request.requestedAt) <= Date.parse(request.preferredDate);
export const isValidClinicMetricRecord = (record) => isNonEmptyString(record.id) &&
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
        isPercentage(record.patientSatisfactionScore)) &&
    (record.documentationMinutesPerDay === undefined ||
        isNonNegativeNumber(record.documentationMinutesPerDay)) &&
    (record.hiringDays === undefined ||
        isNonNegativeNumber(record.hiringDays)) &&
    (record.turnoverRate === undefined ||
        isPercentage(record.turnoverRate)) &&
    (record.absenceRate === undefined ||
        isPercentage(record.absenceRate));
export const isValidStaffMember = (staffMember) => isNonEmptyString(staffMember.id) &&
    isNonEmptyString(staffMember.clinicId) &&
    staffMember.languages.length > 0 &&
    (staffMember.cmeHours === undefined ||
        isNonNegativeNumber(staffMember.cmeHours)) &&
    (staffMember.cmeExpirationDate === undefined ||
        isValidDateString(staffMember.cmeExpirationDate));
export const isValidComplianceRecord = (record) => isNonEmptyString(record.id) &&
    isNonEmptyString(record.clinicId) &&
    isNonEmptyString(record.sourceSystem) &&
    isValidDateString(record.occurredAt) &&
    isPercentage(record.riskScore) &&
    record.containsPatientClinicalData === false &&
    (record.region === "US"
        ? record.jurisdiction === "HIPAA"
        : record.jurisdiction === "UK GDPR");
