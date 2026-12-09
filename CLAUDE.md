# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

My Birdiary is an Expo (SDK 58, React Native 0.88, React 19) app for logging bird sightings, the native version of https://mybirdiary.com. The backend is Appwrite (auth plus TablesDB). Styling is Tailwind v4 through Uniwind (`className` on RN components). The README documents milestones, the database schema and permissions, seed data, images and CI.

## Commands

```sh
npm start / npm run ios / npm run android   # ios also enables Rozenite devtools
npm test                     # single file: npx jest <path>; single test: npx jest -t "<name>"
npm run typegen              # generates gitignored type files typecheck needs; runs on postinstall
npm run typecheck
npm run check / check:fix    # Biome lint + format + import sort; CI runs `check`
npm run validate             # check + typecheck + test (what pre-push runs)
```

Pre-commit runs Biome on staged files; pre-push runs `validate`. CI runs check, typegen, typecheck and tests on PRs (skipped when a PR only touches `README.md`, `CLAUDE.md`, `assets/`, `.husky/` or `.gitignore`).

Open PRs with the `open-pr` skill. The user watches CI and merges with `gh`, so don't merge PRs.

## Conventions

- Biome, not ESLint/Prettier: tabs, double quotes, sorted imports. It covers the whole repo, Markdown included, except `assets/` and gitignored files.
- Files outside `src/app/` are kebab-case; exported symbols keep PascalCase/camelCase.
- Aliases: `@/*` → `src/*`, `@/assets/*` → `assets/*`.
- Read env vars only through `CONFIG` (`src/constants/config.ts`), never `process.env`.
- User-facing strings live only in `constants/messages.ts` (`ERROR_MESSAGES`, `DISPLAY_MESSAGES`).
- Build query keys with `lib/query-keys.ts`, never inline. User-scoped tables include `userId` in the key.
- `services/api` functions catch and rethrow `new Error(getErrorMessage(e))`; the UI shows only `error.message`.
- `[id].tsx` screens throw `ERROR_MESSAGES.INVALID_ROUTE_PARAM` for a non-string `id`; user-scoped screens throw `ERROR_MESSAGES.AUTH_ERROR` with no user.
- Optional columns are typed `T | null`, never empty strings.

## Data layer

The app is table-driven: `TABLES` (`constants/tables.ts`) holds each table's id, `userScoped` flag, `listSelect` and `detailsSelect` fields, `label` and `listHref` (for the details screen's "View all" link) and row mappers (`listItem`, `details`). The generic `List` and `Details` components and the `services/api` read functions are generic over `TableName` and read everything table-specific from it.

`birds`, `birdFamilies`, `birdOrders` and `sightings` are wired in. To add a table: env var in `CONFIG` (plus a test value in `src/test/env.ts` and `.env.example`) → row model and `RowFor` entry in `types/db.ts` → `TABLES` entry (tsc fails until every `TableName` has one).

- Appwrite returns only an ID for a relationship column unless `select` expands it (`"bird.*"`, nested `"bird.birdFamily.*"`). Types model relations as full rows, so only read one as an object when the read's select field loads it: `listItem` mappers see `listSelect` rows and `details` mappers see `detailsSelect` rows. `detailsSelect` for `birds` expands `birdFamily.*` and `birdFamily.birdOrder.*` (bird details links to the family and order), and for `birdFamilies` it expands `birdOrder.*`. Their `listSelect` is `["*"]`, so list mappers get relations as IDs only. `sightings` expands `bird.*` in both reads.
- Appwrite can't enforce required relationship columns. `birds.birdFamily`, `birdFamilies.birdOrder` and `birdImages.bird` are typed non-null because the seed data guarantees them and clients can't write those tables. `sightings.bird` is user-written, so it's `Bird | null` and every read must handle `null`. Don't change either typing without changing that guarantee. The README's "Relationship columns are nullable" section has the reasoning and when to add server-side enforcement.
- Column keys are camelCase; table names are snake_case.
- Write hrefs without route groups (`/birds/[id]`, not `/(app)/(tabs)/birds/[id]`). No path is shared across groups, and `renderRouter` tests register routes without groups, so grouped hrefs render "Unmatched Route" there.
- `LICENSES` (`constants/licenses.ts`) keys must match the Appwrite `license` enum. Image credit format and `bird_images` ID derivation are in the README's "Images" and "Seed data" sections.

## Testing

- Suites live in `src/__tests__/` mirroring `src/`. Helpers go in `src/test/`, since every file under `__tests__/` runs as a suite.
- `react-native-appwrite` is mocked globally in `src/test/setup.ts`. The real SDK can't be loaded with `requireActual` (ESM-only `mqtt`), so add a fake there when using a new SDK helper.
- Don't mock TanStack Query. Render with `renderWithClient` (or `createQueryWrapper` for `renderRouter`) and control data by mocking `services/api` modules. Mock `useAuth` for auth-dependent components.
- RNTL v14: `await render(...)`.
- New row fixtures spread `DEFAULT_APPWRITE_ROW` (`src/test/fixtures.ts`); edge-case rows go in `src/test/mocks.ts`.

## Known issues

- `createSighting` (`services/api/mutate.ts`) uses a hardcoded `birdId` that isn't in `data/birds.csv`, so creating a sighting fails until it's replaced with a real UUID. The form's `commonName` isn't resolved to a bird row yet.
- `getListData` (`services/api/list.ts`) sends no `Query.limit` or paging, so lists get Appwrite's default page (25 rows) and longer tables (birds, families, orders) are cut short.
