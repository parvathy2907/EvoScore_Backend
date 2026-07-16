# Evoscore SRS Calculation Backend

This backend application calculates **Severity Reduction Weightage (SRW)** and **Severity Reduction Score (SRS)** based on the **Initial Severity Score (IS)** and **Reduced Severity Score (RS)**.

## Core Formulas

The calculations are aligned with the spreadsheet logic in the Evoscore framework:

1. **Severity Reduction Weightage (SRW)**:
   $$SRW = \begin{cases} 0 & \text{if } IS = RS \\ 10 & \text{if } RS = 0 \\ \frac{IS}{IS - RS} \times 10 & \text{otherwise} \end{cases}$$

2. **Severity Reduction Score (SRS)** / Normalized SRW:
   $$SRS = \frac{0.9}{1 + e^{-1.2 \times (SRW - 6)}} + 0.1$$

---

## Getting Started

### Installation
Run the following command in the project root to install the dependencies:
```bash
npm install
```

### Running the App
* **Development Mode** (with automatic hot-reloads):
  ```bash
  npm run dev
  ```
* **Production Mode**:
  ```bash
  npm start
  ```

### Running Tests
Run the Jest and Supertest test suite using:
```bash
npm run test
```

---

## API Documentation

### Calculate SRS
* **Endpoint**: `/api/srs/calculate`
* **Method**: `POST`
* **Content-Type**: `application/json`
* **Request Payload**:
  Supports multiple payload naming conventions (`initialSeverity` / `IS` / `initial_severity` and `reducedSeverity` / `RS` / `reduced_severity`):
  ```json
  {
    "initialSeverity": 8.5,
    "reducedSeverity": 5.0
  }
  ```
* **Response Payload (Success - 200 OK)**:
  ```json
  {
    "success": true,
    "data": {
      "initialSeverity": 8.5,
      "reducedSeverity": 5.0,
      "srw": 24.285714285714285,
      "srs": 0.999999998188167,
      "normalized_srw": 0.999999998188167
    }
  }
  ```
* **Response Payload (Error - 400 Bad Request)**:
  ```json
  {
    "success": false,
    "message": "Reduced severity (RS) cannot be greater than initial severity (IS)."
  }
  ```
