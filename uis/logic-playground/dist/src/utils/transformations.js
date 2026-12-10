export const countItems = (items) => items.length;
export const countByCategory = (items, getCategory) => {
    const counts = new Map();
    for (const item of items) {
        const category = getCategory(item);
        counts.set(category, (counts.get(category) ?? 0) + 1);
    }
    return counts;
};
export const sumValues = (items, getValue) => items.reduce((total, item) => {
    const value = getValue(item);
    return Number.isFinite(value) ? total + value : total;
}, 0);
export const averageValues = (items, getValue) => {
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
export const maximumValue = (items, getValue) => {
    const validValues = items
        .map(getValue)
        .filter((value) => Number.isFinite(value));
    return validValues.length === 0
        ? undefined
        : Math.max(...validValues);
};
export const minimumValue = (items, getValue) => {
    const validValues = items
        .map(getValue)
        .filter((value) => Number.isFinite(value));
    return validValues.length === 0
        ? undefined
        : Math.min(...validValues);
};
export const summarizeValues = (items, getValue) => {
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
export const countClinicsByRegion = (clinics) => countByCategory(clinics, (clinic) => clinic.region);
export const countClinicsByLocation = (clinics) => countByCategory(clinics, (clinic) => clinic.location);
export const countAppointmentRequestsByChannel = (requests) => countByCategory(requests, (request) => request.channel);
export const countStaffByRole = (staff) => countByCategory(staff, (member) => member.role);
export const countComplianceByJurisdiction = (records) => countByCategory(records, (record) => record.jurisdiction);
export const calculateNetworkNoShowRate = (records) => {
    const appointmentVolume = sumValues(records, (record) => record.appointmentVolume);
    if (appointmentVolume === 0) {
        return 0;
    }
    const noShowCount = sumValues(records, (record) => record.noShowCount);
    return noShowCount / appointmentVolume * 100;
};
export const calculateNetworkClaimRejectionRate = (records) => {
    const rejectionCount = sumValues(records, (record) => record.claimRejectionCount ?? 0);
    const appointmentVolume = sumValues(records, (record) => record.appointmentVolume);
    return appointmentVolume === 0
        ? 0
        : rejectionCount / appointmentVolume * 100;
};
export const calculateTotalRevenue = (records) => sumValues(records, (record) => record.revenue ?? 0);
export const calculateAveragePatientSatisfaction = (records) => averageValues(records, (record) => record.patientSatisfactionScore ?? 0);
