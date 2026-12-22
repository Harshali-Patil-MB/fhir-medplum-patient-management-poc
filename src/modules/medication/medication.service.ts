import type { Medication } from "@medplum/fhirtypes";
import type { CreateMedicationDto } from "./medication.dto.js";
import { getAuthenticatedMedplum } from "../../config/medplum.js";

// Create Medication using RxNorm
export const createMedicationResource = async (
  data: CreateMedicationDto,
): Promise<Medication> => {
  // Build FHIR Medication resource
  const medication: Medication = {
    resourceType: "Medication",
    status: "active",
    code: {
      coding: [
        {
          system: "http://www.nlm.nih.gov/research/umls/rxnorm",
          code: data.rxnormCode,
          display: data.name,
        },
      ],
      text: data.name,
    },
  };

  // Get authenticated Medplum client
  const medplum = await getAuthenticatedMedplum();

  // Save Medication resource in Medplum
  return medplum.createResource(medication);
};

// Get all medications
export const getAllMedications = async (): Promise<Medication[]> => {
  const medplum = await getAuthenticatedMedplum();
  return await medplum.searchResources("Medication");
};

// Get a single medication by ID
export const getMedicationById = async (id: string): Promise<Medication> => {
  const medplum = await getAuthenticatedMedplum();
  return await medplum.readResource("Medication", id);
};
