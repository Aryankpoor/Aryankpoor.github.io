# ⚡ Modular Pico Macropad

> A custom 5 × 4, 20-key USB macropad with editable firmware and a visual browser configurator.

<p align="center">
  <img src="https://img.shields.io/badge/Raspberry%20Pi-Pico%20H-C51A4A?style=for-the-badge&logo=raspberrypi&logoColor=white" alt="Raspberry Pi Pico H" />
  <img src="https://img.shields.io/badge/CircuitPython-firmware-6644AA?style=for-the-badge&logo=circuitpython&logoColor=white" alt="CircuitPython firmware" />
  <img src="https://img.shields.io/badge/USB-HID-2563EB?style=for-the-badge&logo=usb&logoColor=white" alt="USB HID" />
  <img src="https://img.shields.io/badge/Keys-20-16A34A?style=for-the-badge&logoColor=white" alt="Keys 20" />
  <img src="https://img.shields.io/badge/HTML%20CSS%20JS-Configurator-E34F26?style=for-the-badge&logoColor=white" alt="HTML CSS JS Configurator" />
</p>

## Overview

I built a custom PCB macropad around a removable Raspberry Pi Pico H. Its 20 switches are arranged as a five-row by four-column matrix. CircuitPython scans the matrix and presents the device to a computer as a USB keyboard and media controller.

I wanted the layout to be adaptable, so I made the firmware mapping editable and added a visual configurator. I can select a physical key in the browser, assign an action, inspect the generated Python, then download `code.py` or save it to the mounted Pico drive in a supported browser.

## What I can assign

| Action | Behavior |
|---|---|
| `KEY` | Sends a standard keyboard key |
| `MOD` | Holds a modifier such as Ctrl, Alt, or Windows while the switch is held |
| `MEDIA` | Sends a media or consumer-control command |
| `FUNC` | Runs a predefined shortcut such as screenshot or lock |
| `LAUNCHER` | Opens an application or a folder path |

## Configuring a key

1. Open `index.html` in a modern browser.
2. Select a key in the 5 × 4 layout.
3. Choose an action type and set its value.
4. Review the generated firmware preview.
5. Download `code.py`, or use the browser's directory picker to save it to the Pico drive.

Direct saving uses the File System Access API. It writes a file to a folder selected by the user; it does not flash firmware or use a custom serial protocol. If the browser does not support the directory picker, download the file and copy it to the Pico drive manually.

## Hardware

| Component | Purpose |
|---|---|
| Raspberry Pi Pico H | Removable controller running CircuitPython |
| 20 switches | Main five-row, four-column matrix |
| 1N4148 diodes | Isolate matrix switch paths |
| Custom PCB | Connects the matrix, controller, and expansion header |
| 1 × 4 female header | Interface for a planned three-switch daughterboard |
| USBLC6-2SC6 and 4.7 kΩ resistors | Protection and pull-ups on expansion signal lines |

The expansion connector is on the PCB, but the planned daughterboard firmware integration is still pending hardware assembly and testing.

## Firmware layout

The firmware keeps row and column pin definitions separate from the key mapping. The current five matrix rows use Pico GPIO `GP0` through `GP4`; the column assignments and action table live in `code.py`. This makes the mapping easier to revise without rebuilding the board.

## Technology choices

- **CircuitPython** provides direct access to the Pico's GPIO and USB HID features.
- **USB HID** makes the pad behave like a standard keyboard and media controller without a custom desktop driver.
- **A browser configurator** gives the key map a visual editor and produces the same `code.py` format used by the board.
- **A removable Pico H** keeps the controller replaceable and the PCB reusable.

## Repository

[View the Modular Pico Macropad repository](https://github.com/Aryankpoor/macropad)
