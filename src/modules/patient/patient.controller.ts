import type { Request, Response } from "express";
import { createPatientResource } from "./patient.service.js";
import type { CreatePatientDto } from "./patient.dto.js";

export const createPatient = (req: Request, res: Response): void => {
  try {
    const data: CreatePatientDto = req.body;

    const patient = createPatientResource(data);

    res.status(201).json({
      message: "Patient resource created successfully",
      data: patient,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create patient resource",
    });
  }
};
