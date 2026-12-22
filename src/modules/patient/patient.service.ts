import type { Patient } from "@medplum/fhirtypes";
import type { CreatePatientDto } from "./patient.dto.js";
import { getAuthenticatedMedplum } from "../../config/medplum.js";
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
