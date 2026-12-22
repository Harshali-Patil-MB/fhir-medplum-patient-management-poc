import type { Patient } from "@medplum/fhirtypes";
import type { CreatePatientDto } from "./patient.dto.js";

export const createPatientResource = (data: CreatePatientDto): Patient => {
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

  return patient;
};
