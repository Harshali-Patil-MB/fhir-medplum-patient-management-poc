import "dotenv/config";
import { MedplumClient } from "@medplum/core";

const baseUrl = process.env.MEDPLUM_BASE_URL;
const clientId = process.env.MEDPLUM_CLIENT_ID;
const clientSecret = process.env.MEDPLUM_CLIENT_SECRET;

if (!baseUrl || !clientId || !clientSecret) {
  throw new Error("Missing Medplum environment variables");
}
//create connection client
export const medplum = new MedplumClient({
  baseUrl,
});

let authenticationPromise: Promise<void> | undefined;

export const getAuthenticatedMedplum = async (): Promise<MedplumClient> => {
  if (!authenticationPromise) {
    authenticationPromise = medplum
      .startClientLogin(clientId, clientSecret) //for authentication
      .then(() => undefined)
      .catch((error) => {
        authenticationPromise = undefined;
        throw error;
      });
  }

  await authenticationPromise;

  return medplum;
};
