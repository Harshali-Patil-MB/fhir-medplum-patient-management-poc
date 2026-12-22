import { Router } from "express";
import {
  createMedication,
  getMedicationByIdController,
  getMedications,
} from "./medication.controller.js";

const router = Router();

// POST /medications
router.post("/", createMedication);

// GET /medications
router.get("/", getMedications);

// GET /medications/:id
router.get("/:id", getMedicationByIdController);

export default router;
