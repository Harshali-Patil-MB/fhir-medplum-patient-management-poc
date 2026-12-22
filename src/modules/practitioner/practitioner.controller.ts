import type { Request, Response } from "express";
import { createPractitionerResource } from "./practitioner.service.js";
import type { CreatePractitionerDto } from "./practitioner.dto.js";

// Create Practitioner
export const createPractitioner = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const data: CreatePractitionerDto = req.body;

    const practitioner = await createPractitionerResource(data);

    res.status(201).json({
      message: "Practitioner created successfully in Medplum",
      data: practitioner,
    });
  } catch (error) {
    console.error("Practitioner creation failed:", error);

    res.status(500).json({
      message: "Failed to create practitioner",
    });
  }
};
