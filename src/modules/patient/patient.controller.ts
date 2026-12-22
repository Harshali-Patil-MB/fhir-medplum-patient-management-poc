import type { Request, Response } from "express";
import { createPatientResource, getAllPatients } from "./patient.service.js";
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
