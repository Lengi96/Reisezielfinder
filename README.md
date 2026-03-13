# AI Assisted Preference-to-Destination

A portfolio-quality MVP for turning vague travel intent into structured preferences and exactly three explainable destination recommendations.

## Product concept

This app is intentionally not a travel chatbot and not a booking clone. The core idea is guided preference capture:

- users specify travel details through structured UI controls
- an optional map helps narrow continent and country scope
- a deterministic engine filters and scores curated destinations
- an LLM is used only to write the explanation layer after ranking
- results show transparent fit reasons, tradeoffs, score breakdowns, and compare mode

The UX is designed to answer the question:

> What would a traveler forget to include in a freeform AI prompt, and how can the product capture that cleanly?

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS v4
- shadcn-style UI primitives with Radix
- Prisma
- PostgreSQL
- Zod
- React Hook Form
- Leaflet / React Leaflet
- OpenAI SDK with graceful fallback

## Core architecture

```text
app/
  page.tsx
  api/recommendations/route.ts
  destinations/[slug]/page.tsx

components/
  sections/
  ui/

features/
  finder/
    components/
    hooks/
  recommendations/
    components/
    lib/

lib/
  data/destinations/
  db/
  llm/
  normalization/
  scoring/
  validation/

prisma/
  schema.prisma
  seed.ts
```

## Data model

The main Prisma model is `Destination`, supported by:

- `DestinationHighlight`
- `DestinationTradeoff`
- `RecommendationLog`

The curated starter catalog contains 30 destinations, biased toward:

- Europe
- Mediterranean islands and coasts
- North Africa
- selected long-haul examples in Southeast Asia, the Americas, and South Africa

The same curated dataset powers:

- the Prisma seed script
- local fallback behavior if no database is connected
- initial map/filter metadata on the homepage

## How scoring works

The app validates and normalizes the form payload first, then applies deterministic ranking.

### Flow

1. Validate the preference payload with Zod.
2. Normalize budget, relaxation/activity intent, and region scope.
3. Hard-filter clear mismatches.
4. Score the remaining destinations out of 100.
5. Select the strongest candidates.
6. Ask the LLM to explain only the already-ranked candidates.
7. Return exactly 3 recommendations.

### Score weights

- Budget fit: `25`
- Season / weather fit: `20`
- Trip duration fit: `15`
- Travel style fit: `15`
- Trip type / activity fit: `10`
- Flight fit: `10`
- Complexity / logistics fit: `5`

### Examples of deterministic logic

- budgets far below realistic destination ranges get strongly penalized or filtered out
- rainy-season conflicts matter when the user explicitly wants to avoid them
- short-haul preference penalizes or removes long-haul options
- direct-flight preference adds weight but does not override core fit
- hiking, food, nightlife, overtourism, EU preference, and timezone shift are folded into explainable sub-scores

## How the LLM is used

The LLM is not the matcher.

It only receives:

- normalized preferences
- a ranked candidate set
- structured destination facts
- strict instructions not to invent facts

It is used to:

- choose or confirm the final 3 from the ranked candidate pool
- write concise explanation text
- produce user-facing fit bullets
- produce one grounded tradeoff

If the LLM call fails or no API key is present, the app falls back to deterministic recommendations with template-based explanations.

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create `.env` from `.env.example`.

```bash
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/reisezielfinder"
OPENAI_API_KEY="your_openai_api_key"
OPENAI_MODEL="gpt-4o-mini"
```

### 3. Generate Prisma client

```bash
npm run db:generate
```

### 4. Push schema and seed data

```bash
npm run db:push
npm run db:seed
```

### 5. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Notes on local development

- The homepage and recommendation flow still work without a connected database because the app falls back to the curated in-repo destination catalog.
- For the full Prisma workflow and recommendation logging, configure `DATABASE_URL`.
- For AI-generated explanations, configure `OPENAI_API_KEY`.

## API

### `POST /api/recommendations`

Input:

- guided preference payload from the form

Output:

- normalized preferences
- top 3 recommendations
- score breakdowns
- explanation text
- compare-ready structured recommendation data

## Verification

The project has been verified with:

- `npm run lint`
- `npm run build`
- `npx prisma generate`

`npm run db:seed` was not executed here because it requires a live PostgreSQL `DATABASE_URL`.

## Future improvements

- destination detail enrichment with photo assets and richer local area guidance
- shareable finder URLs with query param persistence
- source airport selection beyond Germany defaults
- saved recommendation history and rerun diffing
- lighter-weight analytics around abandoned preference flows
- multi-region seed expansion while preserving data quality
