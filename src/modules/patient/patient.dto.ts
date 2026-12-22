export interface CreatePatientDto {
  firstName: string;
  lastName: string;
  gender?: "male" | "female" | "other" | "unknown";
  birthDate?: string;
}
