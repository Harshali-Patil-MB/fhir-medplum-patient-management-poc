# Medplum FHIR POC

A backend proof of concept demonstrating how to integrate **FHIR (Fast Healthcare Interoperability Resources)** with **Medplum** using Node.js and Express.

The project exposes REST APIs to create and retrieve healthcare resources stored in Medplum.

## Tech Stack

- Node.js
- Express.js
- JavaScript / TypeScript
- Medplum SDK
- FHIR R4
- PostgreSQL
- Docker
- Postman

## Features

- Integration with a locally hosted Medplum server.
- Creation and retrieval of FHIR resources.
- REST API endpoints for healthcare resource management.
- Resource references between Patients, Practitioners, Medications, and MedicationRequests.

## Implemented FHIR Resources

| Resource | Implemented Operations |
|---|---|
| Patient | Create, Get All, Get by ID |
| Practitioner | Create |
| Medication | Create, Get All, Get by ID |
| MedicationRequest | Create, Get All, Get by ID |

## API Endpoints

Base URL: `http://localhost:3000`

### Patient

| Method | Endpoint | Description |
|---|---|---|
| POST | `/patients` | Create a patient |
| GET | `/patients` | Get all patients |
| GET | `/patients/:id` | Get patient by ID |

### Practitioner

| Method | Endpoint | Description |
|---|---|---|
| POST | `/practitioners` | Create a practitioner |

### Medication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/medications` | Create a medication |
| GET | `/medications` | Get all medications |
| GET | `/medications/:id` | Get medication by ID |

### MedicationRequest

| Method | Endpoint | Description |
|---|---|---|
| POST | `/medication-requests` | Create a medication request |
| GET | `/medication-requests` | Get all medication requests |
| GET | `/medication-requests/:id` | Get medication request by ID |

## MedicationRequest Example

**POST** `/medication-requests`

```json
{
  "patientId": "PATIENT_ID",
  "practitionerId": "PRACTITIONER_ID",
  "medicationId": "MEDICATION_ID",
  "dosageInstruction": "Take one tablet twice daily after food",
  "quantity": 30,
  "quantityUnit": "tablets"
}
```

The MedicationRequest references:

- Patient receiving the medication.
- Practitioner requesting the medication.
- Medication being prescribed.
- Dosage instructions and dispense quantity.

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd <project-folder>
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file and add the required Medplum configuration.

### 4. Start Medplum

Start the local Medplum server using Docker Compose.

### 5. Start the application

Run the development script configured in `package.json`.

### 6. Test APIs

Use Postman to test the available endpoints.

## What is Medplum?

Medplum is an open-source healthcare platform built around FHIR. It provides infrastructure for storing and managing healthcare data using standardized FHIR resources.

## What is FHIR?

FHIR stands for Fast Healthcare Interoperability Resources. It is a standard for exchanging healthcare information between different applications and systems.

## Future Enhancements

- Implement additional FHIR resources.
- Add ServiceRequest and DiagnosticReport.
- Add Observation and Specimen.
- Implement authentication and authorization.
- Add request validation and automated tests.

## Purpose

This POC focuses on understanding FHIR resource structures, Medplum integration, and building REST APIs that interact with FHIR-compliant healthcare data.
