import type { Request, Response } from "express";
import { OperationOutcomeError, isGone, isNotFound } from "@medplum/core";
import type { CreateMedicationDto } from "./medication.dto.js";
import {
  createMedicationResource,
  getAllMedications,
  getMedicationById,
} from "./medication.service.js";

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

// Get all medications
export const getMedications = async (
  _req: Request,
  res: Response,
): Promise<void> => {
  try {
    const medications = await getAllMedications();

    res.status(200).json({
      message: "Medications fetched successfully from Medplum",
      count: medications.length,
      data: medications,
    });
  } catch (error) {
    console.error("Fetching medications failed:", error);

    res.status(500).json({
      message: "Failed to fetch medications",
    });
  }
};

// Get medication by ID
export const getMedicationByIdController = async (
  req: Request<{ id: string }>,
  res: Response,
): Promise<void> => {
  try {
    const { id } = req.params;

    const medication = await getMedicationById(id);

    res.status(200).json({
      message: "Medication fetched successfully from Medplum",
      data: medication,
    });
  } catch (error) {
    // Medplum returns 404 for unknown IDs and 410 for deleted ones
    if (
      error instanceof OperationOutcomeError &&
      (isNotFound(error.outcome) || isGone(error.outcome))
    ) {
      res.status(404).json({
        message: "Medication not found",
      });
      return;
    }

    console.error("Fetching medication failed:", error);

    res.status(500).json({
      message: "Failed to fetch medication",
    });
  }
};
