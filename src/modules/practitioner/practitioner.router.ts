import { Router } from "express";
import { createPractitioner } from "./practitioner.controller.js";

const router = Router();

router.post("/", createPractitioner);

export default router;
