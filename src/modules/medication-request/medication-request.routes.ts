import { Router } from "express";

import {
  createMedicationRequest,
  getMedicationRequests,
} from "./medication-request.controller.js";

const router = Router();

// Create MedicationRequest
router.post("/", createMedicationRequest);

// Get all MedicationRequests
router.get("/", getMedicationRequests);

export default router;
