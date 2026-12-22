import { Router } from "express";

import {
  createMedicationRequest,
  getMedicationRequestByIdController,
  getMedicationRequests,
} from "./medication-request.controller.js";

const router = Router();

// Create MedicationRequest
router.post("/", createMedicationRequest);

// Get all MedicationRequests
router.get("/", getMedicationRequests);

// Get MedicationRequest by ID
router.get("/:id", getMedicationRequestByIdController);

export default router;
