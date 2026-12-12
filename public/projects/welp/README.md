# 🧾 Welp

> A billing workspace for customer records, itemized invoices, and invoice history.

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-14-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js 14" />
  <img src="https://img.shields.io/badge/TypeScript-Application-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Better_Auth-Authentication-111111?style=for-the-badge" alt="Better Auth" />
  <img src="https://img.shields.io/badge/Neon-Postgres-00E599?style=for-the-badge&logo=postgresql&logoColor=111111" alt="Neon Postgres" />
  <img src="https://img.shields.io/badge/Drizzle-ORM-C5F74F?style=for-the-badge&logo=drizzle&logoColor=111111" alt="Drizzle ORM" />
</p>

## Overview

Welp is an invoice management app built around the repeat work of billing customers. It brings customer records, invoice creation, saved invoices, and delivery into a single workspace.

The interface was redesigned around a dedicated home page and a persistent left sidebar. A dark, high-contrast palette, sharp corners, and clear typography keep the workspace direct and consistent across its sections.

## Features

- **Home dashboard** with shortcuts into the main workspace.
- **Customer management** for keeping billing details organized.
- **Invoice creation** with named items, quantities, rates, and a clearly presented total.
- **Invoice history** for reopening and managing saved bills.
- **Invoice delivery** by downloading or emailing a formatted invoice.
- **Account settings** for account and billing details.
- **In-app feedback** through modern dialogs and notifications.

## Typical workflow

1. Sign in to the [Welp workspace](https://welp.co.in).
2. Add a customer or choose an existing record.
3. Create an invoice with a title and itemized charges.
4. Review the invoice, then save, download, or email it.
5. Return to invoice history to find a previous bill.

## Technology

Welp is built with Next.js 14, React, and TypeScript. Better Auth handles email-and-password authentication. PostgreSQL runs on Neon, and Drizzle ORM manages the schema and database queries. Tailwind CSS provides the styling foundation; React Email and Resend are used for invoice email delivery.

## Repository

[View the Welp source code](https://github.com/Aryankpoor/welp)
