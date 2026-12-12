<div align="center">

# Welp 🧾

### A focused workspace for customer records and polished invoices.

[Live app](https://welp.co.in) · [Source code](https://github.com/Aryankpoor/welp)

<p>
<img src="https://img.shields.io/badge/Next.js-14-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js 14" />
<img src="https://img.shields.io/badge/React-18-149ECA?style=for-the-badge&logo=react&logoColor=white" alt="React 18" />
<img src="https://img.shields.io/badge/TypeScript-UI-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
<img src="https://img.shields.io/badge/Better_Auth-Authentication-111111?style=for-the-badge" alt="Better Auth" />
<img src="https://img.shields.io/badge/Neon-Postgres-00E599?style=for-the-badge&logo=postgresql&logoColor=111111" alt="Neon" />
<img src="https://img.shields.io/badge/Drizzle-ORM-C5F74F?style=for-the-badge&logo=drizzle&logoColor=111111" alt="Drizzle ORM" />
</p>

</div>

---

## Why I built it

Billing tends to involve a lot of small repeated tasks: remembering customer details, writing out line items, calculating a total, sending the invoice, and finding it again later. Welp is my attempt to bring those steps into a single, approachable workspace.

The project centers on a practical path from customer record to delivered invoice. It is designed for freelancers, independent professionals, and small teams who want a lightweight way to organize routine billing without turning the process into a full accounting suite.

## The experience

Welp opens to a dedicated home page after sign-in. Instead of making invoice creation the default destination, the home screen works as a launchpad into the areas users return to most.

A fixed left sidebar keeps the main sections visible throughout the workspace. The sidebar is deliberately simple and stays in place, so navigation does not change shape as users move between customers, invoices, and settings.

The visual redesign uses a black foundation, thin borders, sharp corners, and restrained typography. The aim is a direct, focused interface where structure comes from spacing and hierarchy rather than decoration. In-app dialogs and feedback replace disruptive browser alert boxes for common actions.

## What it can do

### Keep customer details together

Create customer records and reuse them when preparing future invoices. This avoids retyping the same billing details for every repeat engagement and gives invoice creation a consistent starting point.

### Create readable invoices

Build an invoice around a selected customer and a descriptive title. Add named line items with quantities and rates, then review the resulting total in context. The layout is structured so the items are easy to scan and the total follows them clearly.

### Return to previous invoices

Saved invoices stay in the workspace history. Reopen a previous invoice when you need to check its details, retrieve a copy, or send it again.

### Deliver a copy to the customer

Preview and download invoices, or send them by email. The recipient receives a formatted invoice presentation rather than an unstyled block of text.

### Manage account and billing details

The settings area provides access to account information and sender details used in the invoice workflow.

## How the workflow fits together

```text
Home
 ├── Customers → create and maintain customer records
 ├── Create invoice → choose customer → add named items → review total
 ├── Invoices → revisit saved invoices → preview, download, or send
 └── Settings → manage account and billing details
```

The sections share a common workspace shell, while each part focuses on one job. Customer data supports invoice creation, invoices remain available in history, and settings hold the account details needed around the billing process.

## Architecture and stack

| Layer | Choice | Role |
| --- | --- | --- |
| Application | Next.js 14, React 18 | Pages, server and client components, routing |
| Language | TypeScript | Types across the application |
| Authentication | Better Auth | Email-and-password sign-in and sessions |
| Database | Neon Postgres | Persistent relational data |
| ORM | Drizzle | Schema definition and database queries |
| Styling | Tailwind CSS and Radix UI | Layout, visual system, and interface primitives |
| Email | React Email and Resend | Invoice email presentation and delivery |
| Hosting | Vercel and Netlify | Production and alternate deployment targets |

Authentication and app data use the same PostgreSQL platform. Better Auth handles account/session flows, while Drizzle provides the typed database layer for application records. Environment-specific public URLs and trusted origins let authentication work across the configured deployment domains.

## Local development

### Prerequisites

- Node.js (use the version in `.nvmrc`)
- npm
- A Neon Postgres database
- Better Auth and email provider configuration

### Start the app

```bash
git clone https://github.com/Aryankpoor/welp.git
cd welp
npm install
```

Copy the variable names from `.env.example` into a local `.env.local`, then supply your own values. Keep secrets out of Git.

```bash
npm run db-create
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000). To create and run the production build locally:

```bash
npm run build
npm start
```

Database schema changes should be applied to the intended Neon database. Use the environment's correct Better Auth URL and trusted origins when switching between localhost, Vercel, and Netlify.

## Project boundaries

Welp helps organize customers and invoices and supports invoice delivery. It is not presented as a complete bookkeeping or tax platform. A payment processor integration that collects funds directly is outside the current documented feature set; invoice delivery should not be confused with automatic payment collection.

## Screenshots

The repository's older README screenshots show earlier versions of parts of the interface and authentication flow. They are intentionally omitted here so this project page describes the current redesign rather than presenting outdated UI as current.

## Project links

- [Open Welp](https://welp.co.in)
- [Browse the repository](https://github.com/Aryankpoor/welp)
