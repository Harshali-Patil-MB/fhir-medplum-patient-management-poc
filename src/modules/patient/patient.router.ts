import { Router } from "express";
import { createPatient } from "./patient.controller.js";

const router = Router();

router.post("/", createPatient);

export default router;
