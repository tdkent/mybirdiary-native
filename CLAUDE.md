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

Pre-commit runs `biome check --write` on staged files (lint-staged), so it auto-fixes; pre-push runs `validate`. CI runs check, typegen, typecheck and tests on PRs (skipped when a PR only touches `README.md`, `CLAUDE.md`, `assets/`, `.husky/` or `.gitignore`).

Open PRs with the `open-pr` skill. The user watches CI and merges with `gh`, so don't merge PRs.

## Conventions

- Biome, not ESLint/Prettier: tabs, double quotes, sorted imports. It covers the whole repo, Markdown included, except `assets/` and files in the repo's `.gitignore` (it doesn't read a global gitignore, so a file ignored only there still fails `check`).
- Files outside `src/app/` are kebab-case; exported symbols keep PascalCase/camelCase.
- Aliases: `@/*` → `src/*`, `@/assets/*` → `assets/*`.
- Read env vars only through `CONFIG` (`src/constants/config.ts`), never `process.env`.
- Every user-facing string (titles, tab labels, field labels, button and link text, fallbacks, errors) lives in `MESSAGES` in `constants/messages.ts`, grouped by feature. Table features are keyed by `TableName`, so generic components read `MESSAGES[table]`. Features use only the sub-keys documented at the top of that file, in that order; strings shared across features go under `common`. A screen has one `titles` entry, used for both its Stack header and its on-screen heading; details headings come from `common.detailsHeading`.
- Build query keys with `lib/query-keys.ts`, never inline. User-scoped tables include `userId` in the key.
- `services/api` functions catch and rethrow `new Error(getErrorMessage(e))`; the UI shows only `error.message`.
- `[id].tsx` screens check `id` with `validateRouteParams` (`lib/validate-route-param.ts`) and render `<NotFound />` instead of `Details` when it returns `null`. Seeded tables take v4 UUIDs, and `sightings` takes the 20-char lowercase hex IDs that `ID.unique()` makes. User-scoped screens get the user from `useUser()`, which throws `MESSAGES.auth.errors.authError` when there is none.
- Render errors in any screen are caught by `ScreenErrorBoundary` (`components/ui/screen-error-boundary.tsx`), set once on the root Stack via `unstable_screenErrorBoundary` in `components/navigators/root-navigator.tsx`. Don't export a per-route `ErrorBoundary` unless a screen needs a different fallback. In dev, LogBox covers the fallback until dismissed; release builds show it directly.
- Optional columns are typed `T | null`, never empty strings.

## Data layer

The app is table-driven: `TABLES` (`constants/tables.ts`) holds each table's id, `userScoped` flag, `listSelect` and `detailsSelect` fields, `viewAllHref` (for the details screen's "View all" link, whose text is `MESSAGES[table].links.viewAll`) and row mappers (`listItem`, `details`). Mappers also return images: `listItem.image` and `details.images`, which are `null` for every table but `birds`. The generic `List` and `Details` components and the `services/api` read functions are generic over `TableName` and read everything table-specific from it.

`birds`, `birdFamilies`, `birdOrders` and `sightings` are wired in. To add a table: env var in `CONFIG` (plus a test value in `src/test/env.ts` and `.env.example`) → row model and `RowFor` entry in `types/db.ts` → `TABLES` entry (tsc fails until every `TableName` has one).

- Appwrite returns only an ID for a relationship column unless `select` expands it (`"bird.*"`, nested `"bird.birdFamily.*"`). Types model relations as full rows, so only read one as an object when the read's select field loads it: `listItem` mappers see `listSelect` rows and `details` mappers see `detailsSelect` rows. `birds` expands `birdImages.*` in both reads, and its `detailsSelect` also expands `birdFamily.*` and `birdFamily.birdOrder.*` (bird details links to the family and order). `birdFamilies` expands `birdOrder.*` in `detailsSelect` only. The other `listSelect`s are `["*"]` apart from `sightings`, which expands `bird.*` in both reads, so those list mappers get relations as IDs only.
- Appwrite can't enforce required relationship columns. `birds.birdFamily`, `birdFamilies.birdOrder` and `birdImages.bird` are typed non-null, and every bird has at least one `birdImages` row (so `primaryImageOrDefault` in `constants/tables.ts` always returns an image), because the seed data guarantees them and clients can't write those tables. Bird fixtures keep that guarantee: the `_BASE` fixtures with `birdImages: []` exist only so image fixtures can point back to their bird. `sightings.bird` is user-written, so it's `Bird | null` and every read must handle `null`. Don't change either typing without changing that guarantee. The README's "Relationship columns are nullable" section has the reasoning and when to add server-side enforcement.
- Lists page by cursor. `getListData` sends `Query.limit(UI.list.limit)` (`constants/ui.ts`), plus `Query.cursorAfter(pageParam)` after the first page, and returns `{ result, lastId }`. `lastId` is the last row's `$id` on a full page and `null` on a short one, which ends paging. `List` feeds it to `useInfiniteQuery`, so a list's cache entry is `{ pages, pageParams }`, and a refetch re-requests every loaded page in order.
- `List` renders a `FlashList`, which needs a width. `ThemedSafeView` is `items-center`, so the list's wrapper sets `alignSelf: "stretch"`; without it the list measures 0 wide and shows nothing.
- Column keys are camelCase; table names are snake_case.
- Write hrefs without route groups (`/birds/[id]`, not `/(app)/(tabs)/birds/[id]`). No path is shared across groups, and `renderRouter` tests register routes without groups, so grouped hrefs render "Unmatched Route" there.
- `bird_images.license` is a varchar, so it's typed `string`. Check it with `isImageLicense` (`constants/licenses.ts`) before indexing `LICENSES`; `ImageAttribution` leaves the license out of the credit for unknown values.
- `BirdImage` (`components/common/bird-image.tsx`) loads `{CONFIG.CDN_URL}/{imageKey}@{320|800|1280}.webp` and lets `expo-image` pick the size. Image credit format and `bird_images` ID derivation are in the README's "Images" and "Seed data" sections.

## Testing

- Suites live in `src/__tests__/` mirroring `src/`, except screen tests, which go in `src/__tests__/screens/` (not `app/`). Helpers go in `src/test/`, since every file under `__tests__/` runs as a suite.
- `react-native-appwrite` is mocked globally in `src/test/setup.ts`. The real SDK can't be loaded with `requireActual` (ESM-only `mqtt`), so add a fake there when using a new SDK helper. The same file mocks `uniwind` and replaces `console.error` with `jest.fn()`, so React errors don't print; spy on it to debug. It also runs `jest.clearAllMocks()` before every test, so suites don't need their own.
- Don't mock TanStack Query. Render with `renderWithClient` (or `createQueryWrapper` for `renderRouter`) and control data by mocking `services/api` modules. Mock `useAuth` for auth-dependent components.
- RNTL v14: `await render(...)`.
- Under `renderRouter`, `router.canGoBack()` returns `false` on a pushed screen's first render (it's `true` on device). Read back-navigation state with the `useCanGoBack()` hook, which is correct there. To unit test both branches, mock `useCanGoBack` (see `go-back-button.test.tsx`). Typed routes also mean `renderRouter` links must use real app hrefs.
- Assert UI text with `MESSAGES` values, not hardcoded copy (details headings: `MESSAGES.common.detailsHeading(title, fixture.commonName)`).
- New row fixtures spread `DEFAULT_APPWRITE_ROW` (`src/test/fixtures.ts`); edge-case rows go in `src/test/mocks.ts`.
- List mocks come in two shapes: `MOCK_APPWRITE_LIST_*` are `listRows` results (`{ rows, total }`) for `services/api` tests, and `MOCK_LIST_PAGE_*` are `getListData` pages (`{ result, lastId }`) for component and screen tests. Don't mock the `{ pages, pageParams }` shape; `useInfiniteQuery` builds it.
- `transformIgnorePatterns` in `jest.config.ts` replaces jest-expo's list instead of extending it, so it repeats the preset's patterns. A new dependency that ships untranspiled ESM goes in that list.
- FlashList measures 0×0 in Jest, so `onEndReached` never fires, even on a scroll event. To test paging, load `@shopify/flash-list/jestSetup` (it fakes a 400×900 list with 100pt items); a list shorter than 900pt then fires `onEndReached` after its first render, and a longer one fires after `userEvent.scrollTo` to the bottom.

## Known issues

- `createSighting` (`services/api/mutate.ts`) uses a hardcoded `birdId` that isn't in `data/birds.csv`, so creating a sighting fails until it's replaced with a real UUID. The form's `commonName` isn't resolved to a bird row yet.
