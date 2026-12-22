import type { Request, Response } from "express";
import { OperationOutcomeError, isGone, isNotFound } from "@medplum/core";
import {
  createPatientResource,
  getAllPatients,
  getPatientById,
} from "./patient.service.js";
import type { CreatePatientDto } from "./patient.dto.js";

export const createPatient = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const data: CreatePatientDto = req.body;

    const patient = await createPatientResource(data);

    res.status(201).json({
      message: "Patient created successfully in Medplum",
      data: patient,
    });
  } catch (error) {
    console.error("Patient creation failed:", error);

    res.status(500).json({
      message: "Failed to create patient",
    });
  }
};

export const getPatients = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const patients = await getAllPatients();

    res.status(200).json({
      message: "Patients fetched successfully from Medplum",
      count: patients.length,
      data: patients,
    });
  } catch (error) {
    console.error("Fetching patients failed:", error);

    res.status(500).json({
      message: "Failed to fetch patients",
    });
  }
};

// Get patient by ID
export const getPatientByIdController = async (
  req: Request<{ id: string }>,
  res: Response,
): Promise<void> => {
  try {
    const { id } = req.params;

    const patient = await getPatientById(id);

    res.status(200).json({
      message: "Patient fetched successfully from Medplum",
      data: patient,
    });
  } catch (error) {
    // Medplum returns 404 for unknown IDs and 410 for deleted ones
    if (
      error instanceof OperationOutcomeError &&
      (isNotFound(error.outcome) || isGone(error.outcome))
    ) {
      res.status(404).json({
        message: "Patient not found",
      });
      return;
    }

    console.error("Fetching patient failed:", error);

    res.status(500).json({
      message: "Failed to fetch patient",
    });
  }
};
