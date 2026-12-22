import { Router } from "express";
import {
  createPatient,
  getPatientByIdController,
  getPatients,
} from "./patient.controller.js";

const router = Router();

router.post("/", createPatient);
router.get("/", getPatients);
router.get("/:id", getPatientByIdController);

export default router;
