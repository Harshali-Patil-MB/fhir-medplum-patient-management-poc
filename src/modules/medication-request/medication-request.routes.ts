import { Router } from "express";

import { createMedicationRequest } from "./medication-request.controller.js";

const router = Router();

// Create MedicationRequest
router.post("/", createMedicationRequest);
export default router;
