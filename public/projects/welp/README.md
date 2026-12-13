# Welp

**A focused billing workspace for independent professionals.** Welp brings customers, invoices, delivery, payment follow-up, and account data controls into one place.

[Open Welp](https://welp.co.in) · [Source code](https://github.com/Aryankpoor/welp) · [Contact support](mailto:aryankap.hatbox791@simplelogin.fr)

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-18-149ECA?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon-008CC1?style=flat-square&logo=postgresql&logoColor=white)
![Drizzle ORM](https://img.shields.io/badge/ORM-Drizzle-C5F74F?style=flat-square&logo=drizzle&logoColor=111)
![Deployment](https://img.shields.io/badge/Deploy-Vercel-111?style=flat-square&logo=vercel&logoColor=white)

---

## What Welp does

Welp is a web application for people who need a straightforward way to keep customer billing organized. It combines reusable customer records, invoice creation and delivery, invoice history, and payment follow-up in one workspace.

Invoice creation and email delivery are available internationally. Welp does not collect or process payments. Its optional UPI workflow gives eligible creators a way to share their own UPI payment details and receive customer-submitted payment evidence; the creator checks their own account and records the payment status.

## Product at a glance

- **Customers:** save, revisit, and edit customer billing details.
- **Invoices:** create, preview, print, download, email, edit, and delete invoices.
- **Clear invoice documents:** show named line items, quantities, prices, totals, optional due dates, and the invoice's saved currency.
- **Invoice history:** review invoice status and amounts, open an invoice, and manage eligible records.
- **Manual UPI follow-up:** for creators who selected India and configured a valid UPI ID, create an invoice with an optional UPI payment page and QR code.
- **Payment evidence:** customers can submit multiple files from a private invoice-specific page. The creator can view or download them and verify payment independently.
- **Payment reporting:** customers can report that they sent payment. The report remains a customer statement; it does not change the invoice to creator-confirmed Paid.
- **Full and partial payments:** creators can record a full payment or a positive partial amount below the invoice total, and can return an invoice to unpaid if a payment is reversed or recorded incorrectly.
- **Custom invoice logo:** add a supported image in Settings → Payment options to include it in the invoice header.
- **Account and data controls:** manage profile and payment details, set proof-retention preferences, request a data export, or start account deletion.
- **Guides and support:** use the Help Center, replay the first-time walkthrough, browse user and developer documentation, and contact support.

## A typical workflow

1. Add a customer once, then reuse the saved details.
2. Create an invoice, add named line items, choose its currency, and optionally set a due date.
3. Review the invoice, then download it or send it by email.
4. If manual UPI is enabled for an eligible invoice, the email can include a private payment-page link. The page presents payment instructions and a QR code, and lets the customer attach evidence and report that payment was made.
5. Review invoice history and submitted files. Check the receiving bank or UPI account directly, then record the amount actually received.

Invoice due dates help organize follow-up. A due date does not disable a payment page or prevent a later transfer.

## Invoices and payment follow-up

### Invoice documents and history

Invoice numbers use a readable sequential format such as **INV-000017**. Each invoice stores the currency selected when it was created, so later changes to the creator's settings do not relabel historical amounts. The invoice shows item names and quantities alongside unit prices and line totals, with the total below the item table.

The generated invoice is available in the workspace for preview and printing, and its formatted version can be sent by email. Invoice history shows the saved amount and currency, the delivery or payment state where applicable, and a **View** action. Invoices and customer records can be edited; an invoice with submitted proof or a recorded payment may have editing restrictions to preserve its history. Deleting an invoice removes that active invoice and its associated payment-page access.

### Optional manual UPI

UPI is an optional, manual workflow for creators whose saved country selection is India. The creator must configure a valid UPI ID, choose whether to enable UPI on an invoice, and can choose whether the UPI ID appears on the invoice document. The UPI ID is not included in invoice email content. The payment page can show payment instructions, a QR code, and an evidence-submission form for an eligible invoice.

For invoices without UPI, the customer page can still provide a way to submit payment evidence and report that payment was sent. It does not display UPI details or expose UPI link activity.

Welp does not connect to a payment processor, initiate a transfer, receive funds, or verify settlement. Opening a payment page, scanning a QR code, submitting a file, or selecting “I’ve completed payment” is not proof that money arrived. The creator is responsible for checking their own account and marking the invoice accordingly.

### Statuses and partial payments

The creator records the amount received after independently checking the payment account. A full payment can be marked paid; a partial payment must be greater than zero and less than the invoice total. Invoice history shows the received amount and remaining total. The creator can set an invoice back to unpaid if a payment is reversed or a status was entered in error. Overdue presentation uses the optional due date and does not disable customer access to payment instructions.

## Workspace experience

Welp uses a dark, high-contrast interface with crisp corners, fine borders, and restrained accent colors for statuses and actions. After sign-in, the user lands on a workspace home page rather than directly in invoice creation. A persistent left sidebar groups billing pages and expandable areas for settings, Help Center, documentation, and policies.

New users can follow a guided walkthrough that introduces the workspace while creating a sample invoice. They can skip it and replay it later from Help Center. The Documentation section is split into shorter guides, and includes a developer guide explaining the application stack and code layout. The Help Center keeps the support form visible on the page and lists the support email address.

Settings are split into two focused pages:

- **Profile:** account name, email, country selection, and privacy/data controls.
- **Payment options:** business/payment information, optional UPI settings, and invoice logo.

## Privacy and data controls

Welp publishes separate Terms of Service, Privacy Notice, and Data Retention Policy pages. Signup requires acceptance of the Terms and records the accepted version and timestamp. The policy pages describe the information used to run the service and the available account controls. They are product disclosures, not a substitute for advice from a qualified legal or tax professional.

Proof files can be stored in private object storage. Users can configure automatic proof retention, with a one-year default and options from three days to five years or no automatic expiry. Retention notices and scheduled cleanup are part of the application. Users can request a downloadable export of account data and can start account deletion after reviewing the deletion and retention information shown in the flow.

Account deletion and data expiry are not a claim that every copy disappears instantly from email inboxes, provider logs, or backups. Any legally required record handling and provider retention are described in the published policies; users should read those pages for current details. Welp's live database is Neon. It is not a cold archive, and the project does not claim that archived material is inaccessible to every infrastructure provider or administrator.

## How the project evolved

Welp began as a smaller invoice tool with conventional top navigation, invoice creation as the central entry point, a simpler invoice layout, and authentication based on Clerk. As the product grew, authentication, account data, customer and invoice workflows, and navigation all needed to evolve together.

The application was reworked in stages:

1. **Authentication and data layer:** Clerk was removed. Authentication moved to Better Auth, with user and application data stored in Neon Postgres through Drizzle ORM. Signup and email changes gained one-time email verification delivered through the same Resend email service used for invoice delivery.
2. **Workspace navigation:** the original top navigation and invoice-first landing were replaced by a dedicated home page and persistent left sidebar. Settings, Help Center, user documentation, and policies were organized into their own sections.
3. **Visual redesign:** the interface moved to a predominantly black palette with thin borders, sharper controls, lighter typography, and restrained color for state and feedback. Dialogs and inline notices replaced generic browser alerts for key actions.
4. **Invoice redesign:** the plain invoice was replaced by a structured document with a clear heading, customer and payment information, a line-item table, and totals beneath the items. Email delivery was updated to use the designed invoice layout as well.
5. **Payment follow-up:** hosted payment providers were considered, but the product settled on manual UPI instructions for eligible creators. Welp does not act as a payment intermediary. Private invoice pages, QR codes, customer reports, and proof uploads support follow-up while leaving payment verification with the creator.
6. **Private file storage:** payment evidence moved to a private Cloudflare R2 bucket. The app uses server-side authorization and short-lived file access rather than publishing proof files as public URLs.
7. **Privacy and account controls:** policy pages, proof-retention preferences, retention notices, a downloadable data export, and an account-deletion flow were added as the data lifecycle became part of the product.
8. **Guidance and maintainability:** the walkthrough, Help Center, shorter user guides, developer guide, invoice/customer editing, and sidebar refinements made the larger application easier to learn and operate.

## Architecture

```
Browser
  └─ Next.js application (Vercel; Netlify deployment is also maintained)
       ├─ Better Auth ─────────────── Neon Postgres
       ├─ Drizzle ORM ─────────────── Neon Postgres
       ├─ Resend ──────────────────── verification, invoices, and support mail
       ├─ Cloudflare R2 ──────────── private proof and logo objects
       └─ Scheduled Vercel route ─── retention notices and eligible cleanup
```

The Next.js server handles authentication, authorization, database operations, email delivery, private file access, and scheduled retention work. Private proof objects are not intended to be publicly browsable.

## Technology

| Area | Technology |
| --- | --- |
| Web framework | Next.js 14 App Router |
| UI | React 18, TypeScript, Tailwind CSS, Radix UI |
| Authentication | Better Auth |
| Relational data | Neon Serverless Postgres |
| Queries and schema | Drizzle ORM and Drizzle Kit |
| Email | Resend, React Email |
| Private object storage | Cloudflare R2 with the S3-compatible API |
| Invoice and payment utilities | react-to-print, qrcode |
| Hosting | Vercel; a Netlify deployment is also maintained |

## Run locally

### Requirements

- Node.js compatible with the Next.js 14 project
- npm
- A Neon Postgres database
- Resend credentials for email features
- Cloudflare R2 credentials for proof upload and private file access

### Install and configure

```
git clone https://github.com/Aryankpoor/welp.git
cd welp
npm install
```

Copy **.env.example** to **.env.local** and provide values for your own services. Never commit **.env.local** or production secrets.

| Variable | Purpose |
| --- | --- |
| NEON_DATABASE_URL | Neon Postgres connection used by the application |
| NEON_DATABASE_URL_DIRECT | Optional direct database URL for schema tooling |
| BETTER_AUTH_SECRET | Secret used by Better Auth |
| BETTER_AUTH_URL | Canonical application URL for Better Auth |
| BETTER_AUTH_TRUSTED_ORIGINS | Comma-separated allowed browser origins |
| NEXT_PUBLIC_APP_URL | Public application URL used in links |
| WELP_APP_URL | Application base URL used in invoice email links |
| RESEND_API_KEY | Server-side Resend API key |
| RESEND_FROM_EMAIL | Verified sender address for outgoing email |
| R2_ACCOUNT_ID | Cloudflare account identifier for R2 |
| R2_BUCKET_NAME | Private R2 bucket name |
| R2_ACCESS_KEY_ID | R2 S3-compatible access key ID |
| R2_SECRET_ACCESS_KEY | R2 S3-compatible secret access key |
| CRON_SECRET | Secret used to authenticate the scheduled retention route |

The local values in **.env.example** are examples only. Set production origins and a verified sender address in the hosting provider's environment settings. Keep secret values server-side.

### Prepare the database and start the app

```
npm run db-create
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Review schema changes carefully before applying them to a database with existing records; schema tooling may prompt about renames, constraints, or data-loss operations.

| Command | Purpose |
| --- | --- |
| npm run dev | Run the local development server |
| npm run build | Create a production build |
| npm run start | Serve the production build |
| npm run db-create | Push the current Drizzle schema to the configured database |
| npm run email | Preview React Email templates |

## Repository map

```
src/
  app/
    api/              Server routes for auth, invoices, email, proof, export, and retention
    components/       Workspace, forms, navigation, and shared UI
    documentation/    User and developer guide pages
    policies/         Terms, privacy, and data retention pages
    pay/              Customer-facing invoice and evidence pages
  db/                 Database connection
  lib/                Auth, database helpers, email, storage, validation, rate limits
  schema.ts           Drizzle database schema
drizzle.config.ts     Drizzle Kit configuration
vercel.json           Scheduled retention task
```

## Deployment

Welp is deployed on Vercel at [welp.co.in](https://welp.co.in); a Netlify deployment is also maintained. Configure the required application and database variables in each hosting environment, with the correct canonical URLs and trusted origins. Resend must use a verified sending domain. The private R2 bucket and its credentials are required for payment-proof uploads and private file viewing. Vercel's scheduled task calls the retention route using **CRON_SECRET**.

After changing environment variables or database schema, check the hosting provider's deployment logs and verify sign-in, email verification, invoice delivery, and private proof access in the deployed environment.

## Operational boundaries

- Welp creates and sends invoices; it does not provide tax, accounting, legal, or payment-settlement services.
- Invoice and email features are international. Manual UPI functionality is limited to the India-specific creator workflow.
- A customer report, payment-page visit, QR scan, or uploaded file does not establish that payment was received.
- Creators must verify incoming funds through their own bank or UPI provider before recording payment.
- Robots directives and request limits guide compliant crawlers and reduce automated abuse; they are not a guarantee against scraping or a replacement for infrastructure-level denial-of-service protection.
- Published policies describe current data practices. Review the live pages for current wording and applicable retention details.

## Links

- [Welp](https://welp.co.in)
- [Source repository](https://github.com/Aryankpoor/welp)
- [Support email](mailto:aryankap.hatbox791@simplelogin.fr)
- [Terms of Service](https://welp.co.in/policies/terms)
- [Privacy Notice](https://welp.co.in/policies/privacy)
- [Data Retention Policy](https://welp.co.in/policies/data-retention)
