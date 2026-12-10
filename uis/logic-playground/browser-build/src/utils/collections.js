export const filterCollection = (items, predicate) => items.filter(predicate);
export const filterByCriteria = (items, predicates) => {
    if (items.length === 0 || predicates.length === 0) {
        return items.length === 0 ? [] : [...items];
    }
    return items.filter((item) => predicates.every((predicate) => predicate(item)));
};
export const filterByKeyValue = (items, key, value) => items.filter((item) => item[key] === value);
export const filterClinicsByRegion = (clinics, region) => clinics.filter((clinic) => clinic.region === region);
export const filterClinicsByLocation = (clinics, location) => clinics.filter((clinic) => clinic.location === location);
export const filterClinicsByServiceArea = (clinics, serviceArea) => clinics.filter((clinic) => clinic.serviceAreas.includes(serviceArea));
export const filterClinicsByLanguage = (clinics, language) => clinics.filter((clinic) => clinic.languages.includes(language));
export const filterAppointmentRequestsByChannel = (requests, channel) => requests.filter((request) => request.channel === channel);
const compareValues = (left, right) => {
    if (typeof left === "number" && typeof right === "number") {
        return left === right ? 0 : left < right ? -1 : 1;
    }
    if (typeof left === "boolean" && typeof right === "boolean") {
        return left === right ? 0 : left ? 1 : -1;
    }
    if (left === null || left === undefined) {
        if (right === null || right === undefined) {
            return 0;
        }
        return -1;
    }
    if (right === null || right === undefined) {
        return 1;
    }
    return String(left).localeCompare(String(right));
};
export const sortByField = (items, key, direction = "asc") => [...items].sort((left, right) => {
    const comparison = compareValues(left[key], right[key]);
    return direction === "asc" ? comparison : -comparison;
});
export const sortByFields = (items, criteria) => {
    if (criteria.length === 0) {
        return [...items];
    }
    return [...items].sort((left, right) => {
        for (const criterion of criteria) {
            const comparison = compareValues(left[criterion.key], right[criterion.key]);
            if (comparison !== 0) {
                return criterion.direction === "asc" ? comparison : -comparison;
            }
        }
        return 0;
    });
};
export const groupBy = (items, getKey) => {
    const grouped = new Map();
    for (const item of items) {
        const key = getKey(item);
        const existingItems = grouped.get(key);
        if (existingItems === undefined) {
            grouped.set(key, [item]);
        }
        else {
            existingItems.push(item);
        }
    }
    return grouped;
};
