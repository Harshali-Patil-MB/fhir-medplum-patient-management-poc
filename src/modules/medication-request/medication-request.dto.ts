export interface CreateMedicationRequestDto {
  patientId: string;
  practitionerId: string;
  medicationId: string;
  dosageInstruction: string;
  quantity: number;
  quantityUnit: string;
}
