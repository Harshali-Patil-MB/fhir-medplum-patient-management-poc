import type { Request, Response } from "express";
import { OperationOutcomeError, isGone, isNotFound } from "@medplum/core";

import type { CreateMedicationRequestDto } from "./medication-request.dto.js";

import {
  createMedicationRequestResource,
  getAllMedicationRequests,
  getMedicationRequestById,
} from "./medication-request.service.js";

// Create MedicationRequest
export const createMedicationRequest = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const data: CreateMedicationRequestDto = req.body;

    const medicationRequest = await createMedicationRequestResource(data);

    res.status(201).json({
      message: "MedicationRequest created successfully in Medplum",
      data: medicationRequest,
    });
  } catch (error) {
    console.error("MedicationRequest creation failed:", error);

    res.status(500).json({
      message: "Failed to create MedicationRequest",
    });
  }
};

// Get all MedicationRequests
export const getMedicationRequests = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const medicationRequests = await getAllMedicationRequests();

    res.status(200).json({
      message: "MedicationRequests fetched successfully from Medplum",
      count: medicationRequests.length,
      data: medicationRequests,
    });
  } catch (error) {
    console.error("Fetching MedicationRequests failed:", error);

    res.status(500).json({
      message: "Failed to fetch MedicationRequests",
    });
  }
};

// Get MedicationRequest by ID
export const getMedicationRequestByIdController = async (
  req: Request<{ id: string }>,
  res: Response,
): Promise<void> => {
  try {
    const { id } = req.params;

    const medicationRequest = await getMedicationRequestById(id);

    res.status(200).json({
      message: "MedicationRequest fetched successfully from Medplum",
      data: medicationRequest,
    });
  } catch (error) {
    // Medplum returns 404 for unknown IDs and 410 for deleted ones
    if (
      error instanceof OperationOutcomeError &&
      (isNotFound(error.outcome) || isGone(error.outcome))
    ) {
      res.status(404).json({
        message: "MedicationRequest not found",
      });
      return;
    }

    console.error("Fetching MedicationRequest failed:", error);

    res.status(500).json({
      message: "Failed to fetch MedicationRequest",
    });
  }
};
