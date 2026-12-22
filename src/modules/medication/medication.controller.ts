import type { Request, Response } from "express";
import type { CreateMedicationDto } from "./medication.dto.js";
import { createMedicationResource } from "./medication.service.js";

// Create Medication Controller
export const createMedication = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const data: CreateMedicationDto = req.body;

    const medication = await createMedicationResource(data);

    res.status(201).json({
      message: "Medication created successfully in Medplum",
      data: medication,
    });
  } catch (error) {
    console.error("Medication creation failed:", error);

    res.status(500).json({
      message: "Failed to create medication",
    });
  }
};
