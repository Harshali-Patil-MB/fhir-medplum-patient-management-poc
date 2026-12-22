import type { Practitioner } from "@medplum/fhirtypes";
import type { CreatePractitionerDto } from "./practitioner.dto.js";
import { getAuthenticatedMedplum } from "../../config/medplum.js";

// Create Practitioner
export const createPractitionerResource = async (
  data: CreatePractitionerDto,
): Promise<Practitioner> => {
  const practitioner: Practitioner = {
    resourceType: "Practitioner",
    name: [
      {
        given: [data.firstName],
        family: data.lastName,
      },
    ],
  };

  if (data.gender) {
    practitioner.gender = data.gender;
  }
  //telecom =>contact info

  if (data.phone || data.email) {
    practitioner.telecom = [];

    if (data.phone) {
      practitioner.telecom.push({
        system: "phone",
        value: data.phone,
      });
    }

    if (data.email) {
      practitioner.telecom.push({
        system: "email",
        value: data.email,
      });
    }
  }

  const medplum = await getAuthenticatedMedplum();

  return await medplum.createResource(practitioner);
};
