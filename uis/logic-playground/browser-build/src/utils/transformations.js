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
export const summarizeRevenueByRegion = (records) => {
    const recordsByRegion = new Map();
    for (const record of records) {
        if (record.revenue === undefined || !Number.isFinite(record.revenue)) {
            continue;
        }
        const regionRecords = recordsByRegion.get(record.region);
        if (regionRecords === undefined) {
            recordsByRegion.set(record.region, [record]);
        }
        else {
            regionRecords.push(record);
        }
    }
    const revenueSummaryByRegion = new Map();
    for (const [region, regionRecords] of recordsByRegion) {
        revenueSummaryByRegion.set(region, summarizeValues(regionRecords, (record) => record.revenue ?? Number.NaN));
    }
    return revenueSummaryByRegion;
};
export const calculateAveragePatientSatisfaction = (records) => {
    const recordsWithScores = records.filter((record) => record.patientSatisfactionScore !== undefined);
    if (recordsWithScores.length === 0) {
        return undefined;
    }
    return averageValues(recordsWithScores, (record) => record.patientSatisfactionScore ?? Number.NaN);
};
