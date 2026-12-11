# 🩺 IoT Health Care Box

> A compact sensor kit designed to monitor heart rate, blood oxygen saturation, ECG, and body temperature.

**Breadcrumbs:** ESP32-C3 Mini · MAX30102 · AD8232 · TMP117 · Embedded C/C++ · I²C · Analog ECG · Custom PCB · IoT

## Purpose

I designed the IoT Health Care Box as a small, custom-PCB health monitoring kit. Its goal is to bring several basic body signals together in one portable system: heart rate, SpO₂, ECG, and body temperature.

The kit is intended as a learning and prototyping platform for people exploring embedded systems, sensor integration, and connected health devices. It tackles the fragmentation of using separate sensor boards and microcontroller wiring for each measurement by bringing the selected components onto one custom board.

> This project is an engineering prototype and is not a medical device. Its readings are not intended for diagnosis or treatment decisions.

## Proposed plan

1. Assemble the sensing components and ESP32-C3 Mini on a custom PCB.
2. Read pulse and oxygen saturation data from the MAX30102.
3. Capture an ECG signal through the AD8232 analog front end.
4. Measure temperature with the TMP117.
5. Process and present the sensor readings through the microcontroller firmware.
6. Extend the prototype with connected monitoring as the software and hardware are developed.

## What I selected and why

| Component | Role in my kit | Design reason |
|---|---|---|
| ESP32-C3 Mini | Main controller and connectivity platform | Combines microcontroller control with wireless capability in a compact module |
| MAX30102 | Optical pulse and SpO₂ sensing | Integrates the optical sensing elements used for pulse and oxygen saturation measurements |
| AD8232 | ECG analog front end | Conditions the small ECG signal for acquisition by the controller |
| TMP117 | Temperature sensing | Provides a dedicated digital temperature sensor for body-temperature measurement experiments |
| Custom PCB | Mechanical and electrical integration | Brings the chosen sensing components and controller together into a single kit |

## System structure

```mermaid
flowchart LR
    MAX[MAX30102<br/>Heart rate · SpO₂] -->|I²C| ESP[ESP32-C3 Mini]
    TMP[TMP117<br/>Temperature] -->|I²C| ESP
    ECG[Electrodes] --> AD[AD8232 ECG front end]
    AD -->|Analog signal| ESP
    ESP --> OUTPUT[Measurement processing and connected monitoring<br/>planned software layer]
```

## Project scope

The repository currently identifies the custom PCB, the selected sensors, and the ESP32-C3 Mini as the core of the kit. The plan above describes the intended system workflow; exact firmware behavior, calibration procedure, enclosure, and cloud/dashboard details should be documented as those parts are implemented.

## Repository

[View IoT Health Care Box on GitHub](https://github.com/Aryankpoor/iot-health-care)

## Portfolio image

Use `public/images/iot-health-care.webp` for the future portfolio card image. A generated asset could show a compact, cleanly rendered sensor kit with ESP32-C3, optical sensor, ECG module, and temperature sensor on a PCB. The image generation tool was unavailable while this package was prepared, so no image file is included yet.
