export interface CreatePractitionerDto {
  firstName: string;
  lastName: string;
  gender?: "male" | "female" | "other" | "unknown";
  phone?: string;
  email?: string;
}
