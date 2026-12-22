import type { Patient } from "@medplum/fhirtypes";
import type { CreatePatientDto } from "./patient.dto.js";
import { getAuthenticatedMedplum } from "../../config/medplum.js";

//create patient
export const createPatientResource = async (
  data: CreatePatientDto,
): Promise<Patient> => {
  const patient: Patient = {
    resourceType: "Patient",
    name: [
      {
        given: [data.firstName],
        family: data.lastName,
      },
    ],
  };

  if (data.gender) {
    patient.gender = data.gender;
  }

  if (data.birthDate) {
    patient.birthDate = data.birthDate;
  }

  const medplum = await getAuthenticatedMedplum();

  return await medplum.createResource(patient);
};

// Get all patients
export const getAllPatients = async (): Promise<Patient[]> => {
  const medplum = await getAuthenticatedMedplum();
  // Search Medplum for Patient resources and return them as an array
  return await medplum.searchResources("Patient");
};

// Get a single patient by ID
export const getPatientById = async (id: string): Promise<Patient> => {
  const medplum = await getAuthenticatedMedplum();
  return await medplum.readResource("Patient", id);
};
