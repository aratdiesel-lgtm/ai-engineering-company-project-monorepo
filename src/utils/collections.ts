import type {
  AppointmentRequest,
  Clinic,
  ClinicLocation,
  Language,
  OutpatientServiceArea,
  Region,
  ReservationChannel,
} from "../types/models";

export type CollectionPredicate<T> = (item: T) => boolean;

export type SortDirection = "asc" | "desc";

export interface SortFieldCriteria<T> {
  readonly key: keyof T;
  readonly direction: SortDirection;
}

export const filterCollection = <T>(
  items: readonly T[],
  predicate: CollectionPredicate<T>,
): T[] => items.filter(predicate);

export const filterByCriteria = <T>(
  items: readonly T[],
  predicates: readonly CollectionPredicate<T>[],
): T[] => {
  if (items.length === 0 || predicates.length === 0) {
    return items.length === 0 ? [] : [...items];
  }

  return items.filter((item) =>
    predicates.every((predicate) => predicate(item)),
  );
};

export const filterByKeyValue = <T, K extends keyof T>(
  items: readonly T[],
  key: K,
  value: T[K],
): T[] => items.filter((item) => item[key] === value);

export const filterClinicsByRegion = (
  clinics: readonly Clinic[],
  region: Region,
): Clinic[] => clinics.filter((clinic) => clinic.region === region);

export const filterClinicsByLocation = (
  clinics: readonly Clinic[],
  location: ClinicLocation,
): Clinic[] => clinics.filter((clinic) => clinic.location === location);

export const filterClinicsByServiceArea = (
  clinics: readonly Clinic[],
  serviceArea: OutpatientServiceArea,
): Clinic[] =>
  clinics.filter((clinic) => clinic.serviceAreas.includes(serviceArea));

export const filterClinicsByLanguage = (
  clinics: readonly Clinic[],
  language: Language,
): Clinic[] => clinics.filter((clinic) => clinic.languages.includes(language));

export const filterAppointmentRequestsByChannel = (
  requests: readonly AppointmentRequest[],
  channel: ReservationChannel,
): AppointmentRequest[] =>
  requests.filter((request) => request.channel === channel);

const compareValues = (left: unknown, right: unknown): number => {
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

export const sortByField = <T, K extends keyof T>(
  items: readonly T[],
  key: K,
  direction: SortDirection = "asc",
): T[] =>
  [...items].sort((left, right) => {
    const comparison = compareValues(left[key], right[key]);
    return direction === "asc" ? comparison : -comparison;
  });

export const sortByFields = <T>(
  items: readonly T[],
  criteria: readonly SortFieldCriteria<T>[],
): T[] => {
  if (criteria.length === 0) {
    return [...items];
  }

  return [...items].sort((left, right) => {
    for (const criterion of criteria) {
      const comparison = compareValues(
        left[criterion.key],
        right[criterion.key],
      );
      if (comparison !== 0) {
        return criterion.direction === "asc" ? comparison : -comparison;
      }
    }
    return 0;
  });
};

export const groupBy = <T, K extends PropertyKey>(
  items: readonly T[],
  getKey: (item: T) => K,
): Map<K, T[]> => {
  const grouped = new Map<K, T[]>();

  for (const item of items) {
    const key = getKey(item);
    const existingItems = grouped.get(key);
    if (existingItems === undefined) {
      grouped.set(key, [item]);
    } else {
      existingItems.push(item);
    }
  }

  return grouped;
};
