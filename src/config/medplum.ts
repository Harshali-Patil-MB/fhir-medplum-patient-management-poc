import { MedplumClient } from "@medplum/core";

//create medplum instance
export const medplum = new MedplumClient({
  baseUrl: process.env.MEDPLUM_BASE_URL,
});
