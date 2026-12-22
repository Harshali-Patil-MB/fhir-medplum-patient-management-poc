import type { MedicationRequest } from "@medplum/fhirtypes";
import type { CreateMedicationRequestDto } from "./medication-request.dto.js";
import { getAuthenticatedMedplum } from "../../config/medplum.js";

// Create MedicationRequest
export const createMedicationRequestResource = async (
  data: CreateMedicationRequestDto,
): Promise<MedicationRequest> => {
  const medicationRequest: MedicationRequest = {
    resourceType: "MedicationRequest",

    // Prescription status
    status: "active",

    // Type of request
    intent: "order", //creating prescription

    // Patient receiving the medication
    subject: {
      reference: `Patient/${data.patientId}`,
    },

    // Practitioner prescribing the medication
    requester: {
      reference: `Practitioner/${data.practitionerId}`,
    },

    // Medication being prescribed
    medicationReference: {
      reference: `Medication/${data.medicationId}`,
    },

    // Dosage instructions
    dosageInstruction: [
      {
        text: data.dosageInstruction,
      },
    ],

    // Quantity prescribed
    dispenseRequest: {
      quantity: {
        value: data.quantity,
        unit: data.quantityUnit,
      },
    },
  };

  const medplum = await getAuthenticatedMedplum();

  return medplum.createResource(medicationRequest);
};

// Get all MedicationRequests
export const getAllMedicationRequests = async (): Promise<
  MedicationRequest[]
> => {
  const medplum = await getAuthenticatedMedplum();

  return medplum.searchResources("MedicationRequest");
};

// Get a single MedicationRequest by ID
export const getMedicationRequestById = async (
  id: string,
): Promise<MedicationRequest> => {
  const medplum = await getAuthenticatedMedplum();

  return medplum.readResource("MedicationRequest", id);
};
