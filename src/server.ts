import express from "express";
import dotenv from "dotenv";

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

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
