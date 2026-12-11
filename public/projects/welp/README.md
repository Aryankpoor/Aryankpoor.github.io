# 🧾 Welp

> A browser-based workspace for customer records, invoice creation, and billing history.

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-web-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js web" />
  <img src="https://img.shields.io/badge/TypeScript-app-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript app" />
  <img src="https://img.shields.io/badge/Drizzle-ORM-C5F74F?style=for-the-badge&logo=drizzle&logoColor=black" alt="Drizzle ORM" />
  <img src="https://img.shields.io/badge/Clerk-auth-6C47FF?style=for-the-badge&logo=clerk&logoColor=white" alt="Clerk auth" />
  <img src="https://img.shields.io/badge/SQL-database-4479A1?style=for-the-badge&logo=postgresql&logoColor=white" alt="SQL database" />
</p>

## Overview

Welp is an invoice management application built around the repeat work of billing customers. Keep customer records in one place, create invoices with as many line items as needed, then save, download, or email a bill. Invoice history makes it possible to reopen a previous document instead of reconstructing it from scratch.

## Features

- Create and manage customer records.
- Build invoices with a title, customer, line items, rates, and quantities.
- Save, retrieve, download, and email invoices.
- Keep an invoice history associated with the workspace.
- Sign in through Clerk using supported identity providers and email.
- Manage account settings and authentication methods.
- Create organizations for small teams (up to five members, according to the project README).

## Typical workflow

1. Sign in to the [Welp dashboard](https://welp.it.com).
2. Add a customer or select an existing customer.
3. Enter invoice details and line items.
4. Save the invoice, download it, or send it by email.
5. Return to invoice history when a previous bill needs review.

## Screenshots

The following images are linked directly from the existing Welp README so they continue to use the project's own screenshots.

### Sign in

![Welp authentication options](https://github.com/user-attachments/assets/342babd7-6412-4cde-882e-dff7afee9d9d)

### Invoice creation

![Welp invoice creation page](https://github.com/user-attachments/assets/dc5cade3-09e4-4941-8a1f-c5d9b216a718)

### Customer management

![Welp customer management](https://github.com/user-attachments/assets/db6be3e8-f9dc-4894-92c0-cac52ce8291a)

### Account management

![Welp account management settings](https://github.com/user-attachments/assets/f7b9947e-fb5f-4368-a14f-d83bb8996a62)

## Technology notes

The repository describes Clerk as the authentication and account-management layer. Drizzle is used for database access, while Next.js provides the web application. Welp is currently web-based; a desktop application was described as a possible future direction in the original project notes.

## Repository

[View Welp on GitHub](https://github.com/Aryankpoor/welp)
