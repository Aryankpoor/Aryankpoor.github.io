# 🧾 Invogen

> Create a simple invoice PDF from an interactive Rust command-line session.

<p align="center">
  <img src="https://img.shields.io/badge/Rust-CLI-000000?style=for-the-badge&logo=rust&logoColor=white" alt="Rust CLI" />
  <img src="https://img.shields.io/badge/Cargo-build-DEA584?style=for-the-badge&logo=rust&logoColor=black" alt="Cargo build" />
  <img src="https://img.shields.io/badge/printpdf-PDF-B31B1B?style=for-the-badge&logoColor=white" alt="printpdf PDF" />
</p>

## Overview

Invogen is a small command-line invoice generator. It prompts for the issuer, due date, recipient, and item count, then gathers a name, rate, and quantity for each item. It calculates each line total and the invoice total, lays out an A4 PDF, and saves it locally using the recipient's name in the filename.

## What it produces

The generated document includes an invoice heading, issuer and recipient details, a due date, line items with rate and quantity, and a total amount. The Rust source uses `printpdf` to draw text and divider lines on the page.

## Flow

```mermaid
flowchart LR
    INPUT[Issuer · due date · recipient] --> ITEMS[Item names · rates · quantities]
    ITEMS --> TOTAL[Calculate line and invoice totals]
    TOTAL --> PDF[Lay out an A4 PDF with printpdf]
    PDF --> FILE[invoice_recipient.pdf]
```

## Build and run

Install the Rust toolchain, then clone the repository and run:

```bash
git clone https://github.com/Aryankpoor/invogen.git
cd invogen
cargo run
```

Answer the prompts in the terminal. The program writes an `invoice_<recipient>.pdf` file in its current working directory.

## Project structure

| File | Purpose |
|---|---|
| `Cargo.toml` | Rust package metadata and dependencies |
| `src/main.rs` | Prompts, totals, PDF layout, and output file creation |

## Notes

This is a deliberately small first version: it uses interactive prompts and a fixed A4 layout. It is most useful as a compact demonstration of Rust CLI input handling and PDF generation.

## Repository

[View Invogen on GitHub](https://github.com/Aryankpoor/invogen)
