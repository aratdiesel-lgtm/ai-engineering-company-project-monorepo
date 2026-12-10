import type {
  AppointmentRequest,
  Clinic,
  ClinicLocation,
  ClinicMetricRecord,
  ComplianceRecord,
  Region,
} from "../../src/types/models";
import {
  filterByCriteria,
  type CollectionPredicate,
  sortByField,
} from "../../src/utils/collections.js";
import {
  binarySearchByKey,
  findClinicById,
  linearSearchIndex,
} from "../../src/utils/search.js";
import {
  calculateAveragePatientSatisfaction,
  calculateNetworkNoShowRate,
  countClinicsByLocation,
  countClinicsByRegion,
  summarizeRevenueByRegion,
} from "../../src/utils/transformations.js";
import {
  isValidAppointmentRequest,
  isValidClinic,
  isValidClinicMetricRecord,
  isValidComplianceRecord,
  isValidDateRange,
} from "../../src/utils/validations.js";

const clinics: readonly Clinic[] = [
  {
    id: "clinic-austin",
    name: "HealthCore Austin",
    region: "US",
    location: "Texas",
    serviceAreas: ["Atención primaria", "Enfermedades crónicas"],
    languages: ["Inglés", "Español"],
    supportsSameDayAppointments: true,
    supportsExtendedHours: true,
    isOnlineBookingAvailable: true,
  },
  {
    id: "clinic-miami",
    name: "HealthCore Miami",
    region: "US",
    location: "Florida",
    serviceAreas: ["Atención primaria", "Consultas con especialistas"],
    languages: ["Inglés", "Español"],
    supportsSameDayAppointments: true,
    supportsExtendedHours: false,
    isOnlineBookingAvailable: false,
  },
  {
    id: "clinic-atlanta",
    name: "HealthCore Atlanta",
    region: "US",
    location: "Georgia",
    serviceAreas: ["Salud preventiva"],
    languages: ["Inglés", "Español"],
    supportsSameDayAppointments: true,
    supportsExtendedHours: true,
    isOnlineBookingAvailable: true,
  },
  {
    id: "clinic-london",
    name: "HealthCore London",
    region: "UK",
    location: "Londres",
    serviceAreas: ["Atención primaria", "Consultas con especialistas"],
    languages: ["Inglés"],
    supportsSameDayAppointments: true,
    supportsExtendedHours: true,
    isOnlineBookingAvailable: true,
  },
  {
    id: "clinic-manchester",
    name: "HealthCore Manchester",
    region: "UK",
    location: "Mánchester",
    serviceAreas: ["Atención primaria", "Salud preventiva"],
    languages: ["Inglés"],
    supportsSameDayAppointments: true,
    supportsExtendedHours: true,
    isOnlineBookingAvailable: true,
  },
];

const appointmentRequest: AppointmentRequest = {
  id: "request-ficticio-001",
  clinicId: "clinic-austin",
  region: "US",
  serviceArea: "Atención primaria",
  channel: "Teléfono",
  preferredLanguage: "Español",
  requestedAt: "2026-12-10T09:00:00.000Z",
  preferredDate: "2026-12-12T10:30:00.000Z",
  noShowRisk: "Bajo",
  isReschedulingRequested: false,
};

const invalidAppointmentRequest: AppointmentRequest = {
  ...appointmentRequest,
  id: "",
  channel: "Llamada a recepción",
};

const metricRecords: readonly ClinicMetricRecord[] = [
  {
    id: "metric-austin",
    clinicId: "clinic-austin",
    region: "US",
    periodStart: "2026-12-07",
    periodEnd: "2026-12-13",
    appointmentVolume: 100,
    noShowCount: 22,
    noShowRate: 22,
    claimRejectionCount: 14,
    claimRejectionRate: 14,
    revenue: 280000,
    patientSatisfactionScore: 91,
  },
  {
    id: "metric-london",
    clinicId: "clinic-london",
    region: "UK",
    periodStart: "2026-12-07",
    periodEnd: "2026-12-13",
    appointmentVolume: 80,
    noShowCount: 12,
    noShowRate: 15,
    revenue: 145000,
    patientSatisfactionScore: 94,
  },
];

const complianceRecord: ComplianceRecord = {
  id: "compliance-ficticio-001",
  clinicId: "clinic-austin",
  jurisdiction: "HIPAA",
  region: "US",
  eventType: "Pista de auditoría",
  occurredAt: "2026-12-10T12:00:00.000Z",
  sourceSystem: "Sistema administrativo ficticio",
  isAuthorized: true,
  auditTrailComplete: true,
  riskScore: 5,
  containsPatientClinicalData: false,
};

const invalidComplianceRecord: ComplianceRecord = {
  ...complianceRecord,
  region: "UK",
  jurisdiction: "HIPAA",
  riskScore: 101,
};

const getElement = <T extends HTMLElement>(id: string): T => {
  const element = document.getElementById(id);
  if (element === null) {
    throw new Error(`Elemento requerido no encontrado: ${id}`);
  }
  return element as T;
};

const getSelectValue = (id: string): string =>
  getElement<HTMLSelectElement>(id).value;

const isRegion = (value: string): value is Region =>
  value === "US" || value === "UK";

const isClinicLocation = (value: string): value is ClinicLocation =>
  value === "Texas" ||
  value === "Florida" ||
  value === "Georgia" ||
  value === "Londres" ||
  value === "Mánchester";

const formatClinics = (items: readonly Clinic[]): string =>
  JSON.stringify(
    items.map((clinic) => ({
      id: clinic.id,
      name: clinic.name,
      region: clinic.region,
      location: clinic.location,
    })),
    null,
    2,
  );

const setTextResult = (id: string, value: unknown): void => {
  getElement<HTMLElement>(id).textContent =
    typeof value === "string" ? value : JSON.stringify(value, null, 2);
};

const runFilter = (): void => {
  const regionValue = getSelectValue("regionFilter");
  const locationValue = getSelectValue("locationFilter");
  const criteria: CollectionPredicate<Clinic>[] = [];

  if (regionValue !== "ALL") {
    if (!isRegion(regionValue)) {
      setTextResult("filterResult", "Región no válida.");
      return;
    }
    criteria.push((clinic) => clinic.region === regionValue);
  }

  if (locationValue !== "ALL") {
    if (!isClinicLocation(locationValue)) {
      setTextResult("filterResult", "Sede no válida.");
      return;
    }
    criteria.push((clinic) => clinic.location === locationValue);
  }

  const filtered = filterByCriteria(clinics, criteria);
  setTextResult(
    "filterResult",
    filtered.length === 0
      ? "Sin clínicas para los criterios seleccionados."
      : formatClinics(filtered),
  );
};

const runSort = (): void => {
  const field = getSelectValue("sortField");
  if (field !== "name" && field !== "region" && field !== "location") {
    setTextResult("sortResult", "Campo no válido.");
    return;
  }

  const direction = getSelectValue("sortDirection") === "desc"
    ? "desc"
    : "asc";
  const sorted = sortByField(clinics, field, direction);
  setTextResult("sortResult", formatClinics(sorted));
};

const runLinearSearch = (): void => {
  const clinicId = getElement<HTMLInputElement>("searchId").value.trim();
  const clinic = findClinicById(clinics, clinicId);
  const index = linearSearchIndex(
    clinics,
    (candidate) => candidate.id === clinicId,
  );

  setTextResult("searchResult", {
    method: "lineal",
    index,
    found: clinic
      ? { id: clinic.id, name: clinic.name }
      : "No encontrado",
  });
};

const runBinarySearch = (): void => {
  const clinicId = getElement<HTMLInputElement>("searchId").value.trim();
  const sortedById = [...clinics].sort((left, right) =>
    left.id.localeCompare(right.id),
  );
  const index = binarySearchByKey(
    sortedById,
    clinicId,
    (clinic) => clinic.id,
    (left, right) => left.localeCompare(right),
  );

  setTextResult("searchResult", {
    method: "binaria",
    index,
    found: index >= 0
      ? {
          id: sortedById[index].id,
          name: sortedById[index].name,
        }
      : "No encontrado",
  });
};

const runReports = (): void => {
  const regionCounts = countClinicsByRegion(clinics);
  const locationCounts = countClinicsByLocation(clinics);
  const revenueSummaryByRegion = summarizeRevenueByRegion(metricRecords);
  const averagePatientSatisfaction =
    calculateAveragePatientSatisfaction(metricRecords);

  setTextResult("reportResult", {
    clinicsByRegion: Object.fromEntries(regionCounts),
    clinicsByLocation: Object.fromEntries(locationCounts),
    revenueSummaryByRegion: Object.fromEntries(revenueSummaryByRegion),
    claimRejectionRatesByClinic: metricRecords.map((record) => ({
      clinicId: record.clinicId,
      region: record.region,
      rate: record.claimRejectionRate,
    })),
    networkNoShowRatePercent:
      calculateNetworkNoShowRate(metricRecords),
    averagePatientSatisfaction:
      averagePatientSatisfaction ?? "Sin datos disponibles",
  });
};

const runValidations = (): void => {
  setTextResult("reportResult", {
    validClinic: isValidClinic(clinics[0]),
    validAppointmentRequest:
      isValidAppointmentRequest(appointmentRequest),
    invalidAppointmentRequest:
      isValidAppointmentRequest(invalidAppointmentRequest),
    validMetricRecord: isValidClinicMetricRecord(metricRecords[0]),
    invalidMetricRecord: isValidClinicMetricRecord({
      ...metricRecords[0],
      noShowCount: 101,
      noShowRate: 101,
    }),
    validComplianceRecord:
      isValidComplianceRecord(complianceRecord),
    invalidComplianceRecord:
      isValidComplianceRecord(invalidComplianceRecord),
    validDateRange: isValidDateRange("2026-12-07", "2026-12-13"),
    invalidDateRange: isValidDateRange("2026-12-13", "2026-12-07"),
  });
};

getElement<HTMLButtonElement>("filterButton").addEventListener(
  "click",
  runFilter,
);
getElement<HTMLButtonElement>("sortButton").addEventListener(
  "click",
  runSort,
);
getElement<HTMLButtonElement>("linearSearchButton").addEventListener(
  "click",
  runLinearSearch,
);
getElement<HTMLButtonElement>("binarySearchButton").addEventListener(
  "click",
  runBinarySearch,
);
getElement<HTMLButtonElement>("reportButton").addEventListener(
  "click",
  runReports,
);
getElement<HTMLButtonElement>("validationButton").addEventListener(
  "click",
  runValidations,
);
