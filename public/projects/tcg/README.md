# 🃏 TCG NOW

> A searchable archive for exploring sports trading-card collections and comparing their checklists.

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 5.x" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/Neo4j-AuraDB-008CC1?style=for-the-badge&logo=neo4j&logoColor=white" alt="Neo4j AuraDB" />
  <img src="https://img.shields.io/badge/Vercel-deployed-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel deployed" />
</p>

## Overview

TCG NOW brings cricket, football, and WWE card sets into one collection explorer. Browse sets by year or season, search the cards within them, and compare selected collections while retaining each card's original serial number, rarity, and position.

The catalogue begins as structured JSON and is imported into Neo4j. A Next.js application serves collection and card data through API routes, then presents it in searchable, sortable tables.

## Features

- Browse collections and their card counts.
- Filter collections by year and season.
- Search card names and visible attributes.
- Sort card lists and paginate larger results.
- Choose which table columns to show.
- Export filtered results as CSV.
- Import JSON card data into Neo4j with the included TypeScript importer.
- Compare cards across selected collections while preserving set-specific metadata.

## How it works

```mermaid
flowchart LR
    DATA[public/data/dataset.json] --> IMPORT[TypeScript importer]
    IMPORT --> DB[(Neo4j AuraDB)]
    DB --> API[Next.js API routes]
    API --> UI[React collection explorer]
    UI --> SEARCH[Search · filters · sort · pagination]
    SEARCH --> EXPORT[CSV export]
    REPO[GitHub repository] --> DATA
    REPO --> DEPLOY[Vercel deployment]
    DEPLOY --> UI
```

## Graph model

| Node | Role | Example properties |
|---|---|---|
| `Collection` | A card set or collection | `code` |
| `Card` | A card entry in a collection | `id`, `sno`, `name`, `type`, `rarity`, `image` |
| `Subcollection` | A team, subset, or grouping | `name` |

Relationships connect a collection to its cards with `CONTAINS`, and cards to their subsets with `IN_SUBCOLLECTION`. This structure supports collection-level browsing and comparisons across related sets.

## Stack

| Technology | Use |
|---|---|
| Next.js 16, React 19, TypeScript | Web application and API routes |
| Tailwind CSS 4 | UI styling |
| Neo4j AuraDB, Cypher, `neo4j-driver` | Graph storage and queries |
| GSAP, Lucide React | Motion and interface icons |
| `tsx` | Running the TypeScript importer |
| Vercel | Deployment |

## Repository

[View TCG NOW on GitHub](https://github.com/Aryankpoor/tcgnow)
