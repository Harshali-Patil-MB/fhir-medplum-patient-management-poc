import type { Request, Response } from "express";
import { OperationOutcomeError, isGone, isNotFound } from "@medplum/core";

import type { CreateMedicationRequestDto } from "./medication-request.dto.js";

import {
  createMedicationRequestResource,
  getAllMedicationRequests,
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
