export const linearSearch = (items, predicate) => items.find(predicate);
export const linearSearchIndex = (items, predicate) => items.findIndex(predicate);
export const binarySearchIndex = (items, target, comparator) => {
    let lowerIndex = 0;
    let upperIndex = items.length - 1;
    while (lowerIndex <= upperIndex) {
        const middleIndex = Math.floor((lowerIndex + upperIndex) / 2);
        const comparison = comparator(target, items[middleIndex]);
        if (comparison === 0) {
            return middleIndex;
        }
        if (comparison < 0) {
            upperIndex = middleIndex - 1;
        }
        else {
            lowerIndex = middleIndex + 1;
        }
    }
    return -1;
};
export const binarySearchByKey = (items, targetKey, getKey, comparator) => {
    let lowerIndex = 0;
    let upperIndex = items.length - 1;
    while (lowerIndex <= upperIndex) {
        const middleIndex = Math.floor((lowerIndex + upperIndex) / 2);
        const currentKey = getKey(items[middleIndex]);
        const comparison = comparator(targetKey, currentKey);
        if (comparison === 0) {
            return middleIndex;
        }
        if (comparison < 0) {
            upperIndex = middleIndex - 1;
        }
        else {
            lowerIndex = middleIndex + 1;
        }
    }
    return -1;
};
export const findClinicById = (clinics, clinicId) => linearSearch(clinics, (clinic) => clinic.id === clinicId);
export const findClinicIndexById = (clinics, clinicId) => linearSearchIndex(clinics, (clinic) => clinic.id === clinicId);
