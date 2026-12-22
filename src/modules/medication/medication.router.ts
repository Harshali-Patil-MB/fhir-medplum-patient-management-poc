import { Router } from "express";
import { createMedication } from "./medication.controller.js";

const router = Router();

// POST /medications
router.post("/", createMedication);

export default router;
