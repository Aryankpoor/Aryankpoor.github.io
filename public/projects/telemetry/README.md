# 🏠 Smart Home IoT Telemetry Platform

> A cloud-connected sensor system that turns temperature and humidity readings into a live, traceable dashboard.

<p align="center">
  <img src="https://img.shields.io/badge/AWS-IoT%20Core-FF9900?style=for-the-badge&logo=amazon-aws&logoColor=white" alt="AWS IoT Core" />
  <img src="https://img.shields.io/badge/Next.js-15-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js 15" />
  <img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 5.x" />
  <img src="https://img.shields.io/badge/Raspberry%20Pi-5-A22846?style=for-the-badge&logo=raspberry-pi&logoColor=white" alt="Raspberry Pi 5" />
  <img src="https://img.shields.io/badge/MQTT-TLS-660066?style=for-the-badge&logo=mqtt&logoColor=white" alt="MQTT TLS" />
  <img src="https://img.shields.io/badge/Vercel-deployed-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel deployed" />
</p>

![Technology stack: AWS IoT Core, Next.js, TypeScript, Raspberry Pi 5, MQTT over TLS, and Vercel](https://img.shields.io/badge/AWS-IoT%20Core-FF9900?style=for-the-badge&logo=amazon-aws&logoColor=white) ![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js) ![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white) ![Raspberry Pi](https://img.shields.io/badge/Raspberry%20Pi-5-A22846?style=for-the-badge&logo=raspberry-pi&logoColor=white) ![MQTT TLS](https://img.shields.io/badge/MQTT-TLS-660066?style=for-the-badge&logo=mqtt&logoColor=white)

## What it does

A DHT11 sensor connected to a Raspberry Pi 5 measures temperature and humidity. A Python client publishes the readings securely to AWS IoT Core using MQTT over TLS. AWS services process and store the readings, and a Next.js dashboard presents the current status and historical trends.

The dashboard distinguishes the last reported reading from a live device state. If the Pi stops reporting, the previous value remains available while the availability indicator shows that it is stale.

## Architecture

```mermaid
flowchart TD
    DHT[DHT11 sensor] --> PI[Raspberry Pi 5 · Python client]
    PI -->|MQTT over TLS · X.509| IOT[AWS IoT Core · ap-south-1]
    IOT --> RULE[IoT Rule] --> INGEST[Lambda · processSensorTelemetry]
    INGEST --> DB[(DynamoDB · current telemetry)]
    INGEST --> S3[(Amazon S3 · historical telemetry)]
    DB --> SENSOR[Lambda · Sensor API]
    S3 --> HISTORY[Lambda · History API]
    SENSOR --> API[API Gateway · SmartHomeTelemetryAPI]
    HISTORY --> API
    API --> WEB[Next.js dashboard · Vercel]
    DB --> BACKUP[AWS Backup] --> MUMBAI[Backup vault · Mumbai]
    MUMBAI -->|Cross-region copy| SINGAPORE[Backup vault · Singapore]
```

## Data flow

1. The Raspberry Pi reads the DHT11 and publishes a timestamped payload over an encrypted MQTT connection.
2. AWS IoT Core authenticates the device certificate and routes matching messages through an IoT Rule.
3. `processSensorTelemetry` evaluates the reading, updates the current state in DynamoDB, and appends historical data to S3.
4. Separate Lambda APIs serve the latest reading and historical series through API Gateway.
5. The dashboard uses the current endpoint for its overview and the history endpoint for charts.
6. AWS Backup protects DynamoDB data and copies recovery points to a second region.

## Reliability and visibility

- X.509 certificate authentication and MQTT over TLS protect device connectivity.
- Temperature thresholds can produce an alert state from incoming readings.
- A last-reported timestamp and device availability state help distinguish stale data from current readings.
- A systemd service can restart the Raspberry Pi client after a process or device restart.
- Current readings and long-term history are stored separately for efficient dashboard access.
- AWS Backup and cross-region copies provide a recovery path for the database.

## Technology map

| Layer | Technology | Responsibility |
|---|---|---|
| Sensor | DHT11 | Temperature and humidity measurements |
| Edge | Raspberry Pi 5, Python | Reads the sensor and publishes telemetry |
| Transport | MQTT over TLS, X.509 | Secure device-to-cloud messaging |
| Ingestion | AWS IoT Core, IoT Rule, Lambda | Routes and processes sensor events |
| Storage | DynamoDB, Amazon S3 | Latest state and historical measurements |
| API | API Gateway, Lambda | Serves current and historical data |
| Dashboard | Next.js 15, TypeScript, Vercel | Displays status and trends |
| Recovery | AWS Backup | Scheduled backup and cross-region copy |

## Repository

[View the Smart Home Telemetry repository](https://github.com/Aryankpoor/sensor-telemetry-dashboard)
