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
- `services/api` functions catch and rethrow `new Error(getErrorMessage(e))`; the UI shows only `error.message`. The exception is `createSession` (`auth.ts`), which lets SDK errors through for `AuthProvider` to map.
- `[id].tsx` screens check `id` with `validateRouteParams` (`lib/validate-route-param.ts`) and render `<NotFound />` instead of `Details` when it returns `null`. Seeded tables take v4 UUIDs, and `sightings` takes the 20-char lowercase hex IDs that `ID.unique()` makes. User-scoped screens get the user from `useUser()`, which throws `MESSAGES.auth.errors.authError` when there is none.
- Render errors in any screen are caught by `ScreenErrorBoundary` (`components/ui/screen-error-boundary.tsx`), set once on the root Stack via `unstable_screenErrorBoundary` in `components/navigators/root-navigator.tsx`. Don't export a per-route `ErrorBoundary` unless a screen needs a different fallback.
- Optional columns are typed `T | null`, never empty strings.
- Uniwind holds the color theme: read it with `useUniwind()` and change it with `Uniwind.setTheme`, not component state. The user's choice is saved in AsyncStorage under `UI.storageKeys.theme`. `_layout.tsx` sets `"system"` synchronously, then `useRestoreTheme` (in `SplashScreenController`) applies the saved theme, and the splash stays up until both it and the auth check finish.

## Data layer

The app is table-driven: `TABLES` (`constants/tables.ts`) holds each table's config and row mappers. The generic `List` and `Details` components and the `services/api` read functions are generic over `TableName` and read everything table-specific from it.

`birds`, `birdFamilies`, `birdOrders` and `sightings` are wired in. To add a table: env var in `CONFIG` (plus a test value in `src/test/env.ts` and `.env.example`) → row model and `RowFor` entry in `types/db.ts` → `TABLES` entry (tsc fails until every `TableName` has one).

- Appwrite returns only an ID for a relationship column unless `select` expands it (`"bird.*"`, nested `"bird.birdFamily.*"`), but types model relations as full rows, so tsc won't catch a wrong read. Only read a relation as an object if that read's select expands it: `listItem` mappers see `listSelect` rows and `details` mappers see `detailsSelect` rows.
- `sightings.bird` is user-written, so it's `Bird | null` and every read must handle `null`. The other relations are typed non-null, and every bird has at least one `birdImages` row, because the seed data guarantees it; bird fixtures must too (the `_BASE` ones exist only so image fixtures can point back to their bird). Don't change either typing without changing that guarantee. See "Relationship columns are nullable" in the README.
- Lists page by cursor with `useInfiniteQuery`, so a list's cache entry is `{ pages, pageParams }`, where each page is a `getListData` result (`{ result, lastId }`; a `null` `lastId` ends paging).
- `List` renders a `FlashList`, which needs a width. `ThemedSafeView` is `items-center`, so the list's wrapper sets `alignSelf: "stretch"`; without it the list measures 0 wide and shows nothing.
- Column keys are camelCase; table names are snake_case.
- Write hrefs without route groups (`/birds/[id]`, not `/(app)/(tabs)/birds/[id]`). No path is shared across groups, and `renderRouter` tests register routes without groups, so grouped hrefs render "Unmatched Route" there.
- `src/constants/bird-search.json` (`id` and `commonName` of every bird) is bundled for the sighting form: Fuse searches it, the Zod schema validates against its names, and the form gets the `bird` ID to save from it. It's generated from the gitignored `data/birds.csv` with no script in the repo, so regenerate it (then run `check:fix`) whenever that file's IDs or names change.
- `bird_images.license` is a varchar, so it's typed `string`. Check it with `isImageLicense` (`constants/licenses.ts`) before indexing `LICENSES`.
- `BirdImage` (`components/common/bird-image.tsx`) loads `{CONFIG.CDN_URL}/{imageKey}@{320|800|1280}.webp` and lets `expo-image` pick the size. Image credit format and `bird_images` ID derivation are in the README's "Images" and "Seed data" sections.

## Testing

- Suites live in `src/__tests__/` mirroring `src/`, except screen tests, which go in `src/__tests__/screens/` (not `app/`). Helpers go in `src/test/`, since every file under `__tests__/` runs as a suite.
- `react-native-appwrite` is mocked globally in `src/test/setup.ts`. The real SDK can't be loaded with `requireActual` (ESM-only `mqtt`), so add a fake there when using a new SDK helper. The same file mocks `uniwind` (`Uniwind.setTheme` is a `jest.fn()`, and `useUniwind()` returns the system theme), mocks AsyncStorage with the package's in-memory mock, and replaces `components/list/toolbar` with `() => null` (see the sort menu entry below). Before every test it runs `jest.clearAllMocks()`, so suites don't need their own, and `AsyncStorage.clear()`, since clearing mocks doesn't empty the mock's store. Override a storage read per test with `jest.mocked(AsyncStorage.getItem).mockResolvedValueOnce(...)`. After every test it runs `jest.useRealTimers()`, because `renderRouter` turns on fake timers and never turns them off, and `jest.restoreAllMocks()`, which undoes `jest.spyOn` mocks. `console.error` isn't mocked globally: a test that expects an error silences it with `jest.spyOn(console, "error").mockImplementation(() => {})`, so unexpected React errors in other tests still print.
- Don't mock TanStack Query. Render with `renderWithClient` (or `createQueryWrapper` for `renderRouter`) and control data by mocking `services/api` modules. Mock `useAuth` for auth-dependent components.
- RNTL v14: `await render(...)`.
- Under `renderRouter`, `router.canGoBack()` returns `false` on a pushed screen's first render (it's `true` on device). Read back-navigation state with the `useCanGoBack()` hook, which is correct there. To unit test both branches, mock `useCanGoBack` (see `go-back-button.test.tsx`). Typed routes also mean `renderRouter` links must use real app hrefs.
- Assert UI text with `MESSAGES` values, not hardcoded copy (details headings: `MESSAGES.common.detailsHeading(title, fixture.commonName)`).
- New row fixtures spread `DEFAULT_APPWRITE_ROW` (`src/test/fixtures.ts`); edge-case rows go in `src/test/mocks.ts`. `bird-search.json` isn't mocked, so a bird fixture used in a sighting form test needs its real `$id` and `commonName`.
- List mocks come in two shapes: `MOCK_APPWRITE_LIST_*` are `listRows` results (`{ rows, total }`) for `services/api` tests, and `MOCK_LIST_PAGE_*` are `getListData` pages (`{ result, lastId }`) for component and screen tests. Don't mock the `{ pages, pageParams }` shape; `useInfiniteQuery` builds it.
- `transformIgnorePatterns` in `jest.config.ts` replaces jest-expo's list instead of extending it, so it repeats the preset's patterns. A new dependency that ships untranspiled ESM goes in that list.
- FlashList measures 0×0 in Jest, so `onEndReached` never fires, even on a scroll event. To test paging, load `@shopify/flash-list/jestSetup` (it fakes a 400×900 list with 100pt items); a list shorter than 900pt then fires `onEndReached` after its first render, and a longer one fires after `userEvent.scrollTo` to the bottom.
- FlashList sets its loaded state in an animation frame after first layout. A test that ends as soon as rows appear leaves that frame pending, and React warns that an update to FlashList wasn't wrapped in `act(...)`. Call `await flushFlashList()` (`src/test/flash-list.ts`) once the rows are on screen. It hangs under fake timers, so it only works in tests that don't call `renderRouter`.
- `Stack.Toolbar` passes its items to the native header, which Jest can't render, so the sort menu can't be queried as is. To test it, `jest.unmock("@/components/list/toolbar")` and mock `expo-router`'s `Stack.Toolbar` with `MockStackToolbar` (`src/test/stack-toolbar.tsx`), which renders the menu title as text and each action as a radio button checked by `isOn` (see `toolbar.test.tsx` and the sort test in `birds.test.tsx`). Take sort options from `TABLES[table].sortColumns`, not fixtures, so tests use the keys the app caches under.
- `@expo/ui` components render as opaque `ViewManagerAdapter_ExpoUI` nodes in Jest: their text is a `text` prop, so `getByText` can't find it, and a `Picker` can't be pressed. Testing one needs an `@expo/ui` mock, as `Stack.Toolbar` does.

## Known issues

- Bird search ignores diacritics but not the ʻokina, so a Hawaiian name typed with a plain apostrophe (`'oma'o` for ʻŌmaʻo) finds nothing; `omao` works.
