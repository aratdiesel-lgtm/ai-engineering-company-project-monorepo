import type { Clinic } from "../types/models";

export type ItemPredicate<T> = (item: T) => boolean;

export type ItemComparator<T> = (left: T, right: T) => number;

export type KeyComparator<K> = (left: K, right: K) => number;

export const linearSearch = <T>(
  items: readonly T[],
  predicate: ItemPredicate<T>,
): T | undefined => items.find(predicate);

export const linearSearchIndex = <T>(
  items: readonly T[],
  predicate: ItemPredicate<T>,
): number => items.findIndex(predicate);

export const binarySearchIndex = <T>(
  items: readonly T[],
  target: T,
  comparator: ItemComparator<T>,
): number => {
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
    } else {
      lowerIndex = middleIndex + 1;
    }
  }

  return -1;
};

export const binarySearchByKey = <T, K>(
  items: readonly T[],
  targetKey: K,
  getKey: (item: T) => K,
  comparator: KeyComparator<K>,
): number => {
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
    } else {
      lowerIndex = middleIndex + 1;
    }
  }

  return -1;
};

export const findClinicById = (
  clinics: readonly Clinic[],
  clinicId: string,
): Clinic | undefined =>
  linearSearch(clinics, (clinic) => clinic.id === clinicId);

export const findClinicIndexById = (
  clinics: readonly Clinic[],
  clinicId: string,
): number =>
  linearSearchIndex(clinics, (clinic) => clinic.id === clinicId);
