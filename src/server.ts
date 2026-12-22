import express from "express";
import dotenv from "dotenv";
import patientRoutes from "./modules/patient/patient.router.js";
import practitionerRoutes from "./modules/practitioner/practitioner.router.js";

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

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
