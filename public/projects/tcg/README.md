# 🃏 TCG NOW

> A searchable archive for exploring sports trading-card collections and comparing their checklists.

**Breadcrumbs:** Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Neo4j AuraDB · Cypher · GSAP · Lucide React · Vercel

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
