import express from "express";
import dotenv from "dotenv";
import patientRoutes from "./modules/patient/patient.router.js";
import practitionerRoutes from "./modules/practitioner/practitioner.router.js";
import medicationRoutes from "./modules/medication/medication.router.js";
import medicationRequestRoutes from "./modules/medication-request/medication-request.routes.js";

dotenv.config();

const app = express();

// Middleware to parse incoming JSON requests
app.use(express.json());

// Health-check API
app.get("/", (req, res) => {
  res.status(200).json({
    message: "FHIR Medplum POC is running!",
  });
});

app.use("/patients", patientRoutes);
app.use("/practitioners", practitionerRoutes);
app.use("/medications", medicationRoutes);
app.use("/medication-requests", medicationRequestRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
