# My Birdiary Native

## Project Description

**My Birdiary Native** is a user-friendly mobile application for birdwatchers to record their bird sightings. Birders will be able to pick from more than 800 North American bird species and add a date and notes for each sighting.

My Birdiary Native is the mobile-only version of the web application Birdiary at https://mybirdiary.com.

The application is intended for birding enthusiasts looking for a user-friendly application they can use anywhere, including in the field, to record, store, and track their birding diary and life lists.

## Status

The application is still in early development, with the second milestone (MVP #2) in active development.

### MVP 1 Features

- [x] User authentication
- [x] Birdpedia and bird details screens (placeholder data)
- [x] Sightings and sighting details screens
- [x] Create a new sighting with user-specific read, update, delete permissions

### MVP 2 Features

- [x] Build out the database and add production data
- [ ] Display production data on all screens
- [x] Add new Bird Family list and details screens
- [x] Add new Bird Order list and details screens
- [x] Display bird images
- [x] Create sighting form uses production data
- [ ] Edit sightings
- [ ] Delete sightings
- [x] Name input searches bird data to show auto-fill options
- [ ] Apply basic styling
- [x] Add manual light/dark mode switcher
- [x] Paginate lists (infinite scroll)
- [x] Sort lists

### Limitations and stubs

- New sighting form incomplete
  - no location data
- Authentication is incomplete
  - verify email
  - forgot password
  - password requirements
  - disposable email security checks

See the [Roadmap section](#roadmap) for more info

## Tech stack

- TypeScript v6
- Expo SDK v58
- React Native v0.88
- React v19
- Expo Router
- Appwrite
- TanStack Query
- Tailwind, Uniwind
- React Hook Form
- Zod
- Jest
- Biome
- Luxon
- Fuse.js

## Prerequisites

- Node 22.22.1+, 24.3+, or 26.x
  - Current development version: 24.22.1
- npm 10+
- Xcode with iOS Simulator and/or Android Studio
- Appwrite (see [Backend Setup](#backend-setup))

## Getting started

1. Clone the [`mybirdiary-native` repository](https://github.com/tdkent/mybirdiary-native)
2. `npm install`
3. Create a `.env` file from `.env.example` (see [Backend Setup](#backend-setup))
4. Run the application.
   - Use `npm run ios` to open the app in iOS Simulator with Expo Go.
   - Use `npm run android` to open the app on an Android device or emulator with Android Studio.
   - Use `npm start` to see all options for running the application.
5. Successful first run should navigate the app to the login screen.

## Environment variables

```bash
# .env.example

# Appwrite client
EXPO_PUBLIC_APPWRITE_ENDPOINT=https://<region>.cloud.appwrite.io/v1
EXPO_PUBLIC_APPWRITE_PLATFORM=com.mybirdiary.app
EXPO_PUBLIC_APPWRITE_PROJECT_ID=

# Appwrite database
EXPO_PUBLIC_DATABASE_ID=
EXPO_PUBLIC_BIRDS_TABLE_ID=
EXPO_PUBLIC_BIRD_FAMILIES_TABLE_ID=
EXPO_PUBLIC_BIRD_ORDERS_TABLE_ID=
EXPO_PUBLIC_SIGHTINGS_TABLE_ID=

# CDN
EXPO_PUBLIC_CDN_URL=
```

#### `EXPO_PUBLIC_APPWRITE_ENDPOINT`

The region where the Appwrite services endpoint resides.

Appwrite console -> Projects -> Project Dashboard

#### `EXPO_PUBLIC_APPWRITE_PLATFORM`

Must match `bundleIdentifier` / `package` value in `app.json`.

Appwrite console -> Projects -> App

#### `EXPO_PUBLIC_APPWRITE_PROJECT_ID`

Appwrite console -> Projects -> Project Dashboard

#### `EXPO_PUBLIC_DATABASE_ID`

Appwrite console -> Projects -> Databases

#### `EXPO_PUBLIC_BIRDS_TABLE_ID`

> ID of the `birds` table

Appwrite console -> Projects -> Databases -> Database tables

#### `EXPO_PUBLIC_BIRD_FAMILIES_TABLE_ID`

> ID of the `bird_families` table

Appwrite console -> Projects -> Databases -> Database tables

#### `EXPO_PUBLIC_BIRD_ORDERS_TABLE_ID`

> ID of the `bird_orders` table

Appwrite console -> Projects -> Databases -> Database tables

#### `EXPO_PUBLIC_SIGHTINGS_TABLE_ID`

> ID of the `sightings` table

Appwrite console -> Projects -> Databases -> Database tables

#### `EXPO_PUBLIC_CDN_URL`

> Cloudfront CDN URL

AWS Console > CloudFront distribution

> [!CAUTION]
> Variables in `.env` prefixed with `EXPO_PUBLIC` are included in the app bundle. Do NOT use `EXPO_PUBLIC_` for secrets!

## Backend Setup

The application uses [Appwrite backend-as-a-service](https://appwrite.io) for authentication and data persistence. Register an iOS platform and an Android platform in the Appwrite project, both using `com.mybirdiary.app`, and make sure `EXPO_PUBLIC_APPWRITE_PLATFORM` uses the same value.

### Authentication

The app uses [Appwrite's email and password login](https://appwrite.io/docs/products/auth/email-password) protocol.

### Database

Uses [Appwrite TablesDB](https://appwrite.io/docs/products/databases/tablesdb)

#### Tables

`birds`

- `$id`: stable uuid
- `commonName`: common name of the bird species (varchar (64), required, unique)
- `searchName`: common name with some special characters removed, used for search and sorting (varchar (64), required, unique)
- `scientificName`: scientific name of the bird species (varchar (64), required, unique)
- `description`: description of the bird (varchar (255), required)
- `birdImages`: all images of the bird (from two-way `bird_images` relationship)
- `birdFamily`: family of bird (relationship)
  - `relationship type`: two-way
  - `related table`: `bird_families`
  - `column key`: `birdFamily`
  - `relation`: many-to-one `bird_families` -> `birds`
  - `on delete`: Restricted (a row in `bird_families` cannot be deleted if there is a related row in `bird`)
- `$createdAt`: auto-generated when row is created (datetime)
- `$updatedAt`: auto-generated when row is updated (datetime)

`bird_families`

- `$id`: stable uuid
- `commonName`: common name of the bird family (varchar (64), required, unique)
- `scientificName`: scientific name of the bird family (varchar (64), required, unique)
- `description`: description of the bird family (varchar (255), required)
- `birds`: all birds related to the family (from two-way `birds` relationship)
- `birdOrder`: order of bird family (relationship)
  - `relationship type`: two-way
  - `related table`: `bird_orders`
  - `column key`: `birdOrder`
  - `relation`: many-to-one `bird_orders` -> `bird_families`
  - `on delete`: Restricted (a row in `bird_orders` cannot be deleted if there is a related row in `bird_families`)
- `$createdAt`: auto-generated when row is created (datetime)
- `$updatedAt`: auto-generated when row is updated (datetime)

`bird_orders`

- `$id`: stable uuid
- `commonName`: common name of the bird order (varchar (64), required, unique)
- `scientificName`: scientific name of the bird order (varchar (64), required, unique)
- `description`: description of the bird order (varchar (255), required)
- `birdFamilies`: all bird families related to the order (from two-way `bird_families` relationship)
- `$createdAt`: auto-generated when row is created (datetime)
- `$updatedAt`: auto-generated when row is updated (datetime)

`bird_images`

- `$id`: stable uuid
- `author`: cleaned up author string for display (varchar (255), required)
- `authorOriginal`: original author attribution copied from source (varchar (255), required)
- `license`: usage license of the image (varchar (64), required)
- `imageKey`: key used to fetch image from bucket (varchar (64), required, unique)
- `variant`: variation of depicted bird (enum: "Adult", "Juvenile")
- `isPrimary`: if true, use image as header (boolean, default `false`)
- `bird`: bird depicted in the image (relationship)
  - `relationship type`: two-way
  - `related table`: `birds`
  - `column key`: `bird`
  - `relation`: many-to-one `birds` -> `bird_images`
  - `on delete`: Restricted (a row in `birds` cannot be deleted if there is a related row in `bird_images`)
- `$createdAt`: auto-generated when row is created (datetime)
- `$updatedAt`: auto-generated when row is updated (datetime)

`sightings`

- `$id`: auto-generated row id (string)
- `bird`: species of bird sighted (relationship)
  - `relationship type`: one-way
  - `related table`: `birds`
  - `column key`: `bird`
  - `relation`: many-to-one `sightings` -> `birds`
  - `on delete`: Restricted (a row in `birds` cannot be deleted if there is a related row in `sightings`)
- `date`: date of sighting (datetime, required)
- `notes`: optional user-generated notes on their sighting (varchar (150), nullable)
- `$createdAt`: auto-generated when row is created (datetime)
- `$updatedAt`: auto-generated when row is updated (datetime)

#### Relationship columns are nullable

Appwrite can't make a relationship column required. The console's Required option for a relationship column is accepted but not enforced, and a row with no relation stores `null`. There are no server-side validation hooks either: database events fire only after a write has happened.

- `birds.birdFamily`, `bird_families.birdOrder` and `bird_images.bird` are required by convention. Every seeded row has been checked to have its relation, and clients can't write to these tables (see [Permissions](#permissions)), so the app treats these columns as never `null`.
- Every `birds` row has at least one `bird_images` row, so the app treats `birds.birdImages` as never empty and picks the primary image (or the first one) without a fallback. Check this when adding birds or removing images.
- `sightings.bird` is written by users and isn't enforced on the server. The sighting form validates the bird before submitting, but a user could call the Appwrite API directly and create or update a sighting with no bird. That's accepted for now, because row-level security means such a row is only ever visible to the user who made it, and the app handles a `null` bird when rendering. If sightings ever become visible to other users or feed shared data like stats or leaderboards, enforce this on the server: remove client create and update permissions on `sightings` and route those writes through an Appwrite Function that validates the bird.

#### Permissions

- `birds`: Read permissions active for all authenticated users. Create, Update, and Delete are disallowed for all users.

- `bird_families`: Read permissions active for all authenticated users. Create, Update, and Delete are disallowed for all users.

- `bird_orders`: Read permissions active for all authenticated users. Create, Update, and Delete are disallowed for all users.

- `bird_images`: Read permissions active for all authenticated users. Create, Update, and Delete are disallowed for all users.

- `sightings`: Create permissions active for all authenticated users at the table level. Read, Update, and Delete must **not** be granted at table level. Turn on Row level security (RLS) so that the per-row permissions set in `mutate.ts` give access only to the user who created the row. A user calling the Appwrite API directly can still grant roles they belong to, such as `Role.any()` or `Role.users()`, and make their own sightings readable by others; like a missing `bird`, this only affects their own data, and the Function-based write path described in [Relationship columns are nullable](#relationship-columns-are-nullable) would close it too.

#### Seed data

The seed data lives in `data/` as CSV files, one per table. The folder is gitignored. Every row has a stable UUID `$id`, so IDs stay the same across re-imports and environments.

| File                | Table           | Relationship column |
| ------------------- | --------------- | ------------------- |
| `bird_orders.csv`   | `bird_orders`   | —                   |
| `bird_families.csv` | `bird_families` | `birdOrder`         |
| `birds.csv`         | `birds`         | `birdFamily`        |
| `bird-images.csv`   | `bird_images`   | `bird`              |

Import them in the order above with Appwrite's [CSV import](https://appwrite.io/docs/products/databases/tablesdb/csv-imports). Each relationship column holds the `$id` of a row in the table before it, so that row must already exist. Every row must include its relationship column: Appwrite won't reject a row without one, and the app assumes these relations are never `null` (see [Relationship columns are nullable](#relationship-columns-are-nullable)).

Things to know about CSV imports:

- Save the files with LF line endings. With CRLF endings, an import of `bird-images.csv` failed on the first row of every batch after the first.
- Appwrite imports rows in batches of 100. If any `$id` in a batch already exists, the whole batch fails, so don't re-import a full file into a table that already has rows. To retry failed rows, import a CSV containing only those rows.
- Enum columns such as `bird_images.variant` reject any value outside their allowed list. An empty value only imports if the column isn't required.

Each `bird_images` row's `imageKey` is the base name (ex. `blue-jay-adult-1-v1` of full file name `blue-jay-adult-1-v1@1280.webp`) of the default image, and its `$id` is the UUIDv5 of that `imageKey` under the namespace `78c3b419-9813-5693-9e50-2351d049d3a8`, so the same image always gets the same ID.

The source image files are in `assets/bird-images/` (gitignored; the current set is in `raw-updated-12032026/`), named `{imageKey}.{ext}`. See [Images](#images) for how they're processed and served.

#### bird-search.json

`bird-search.json` is a data store used to display search results in response to user input. It is generated from `birds.csv` and needs to be regenerated when that file changes.

### Images

All bird images are downloaded from Wikimedia Commons (mostly `.jpg`, plus some `.jpeg` and one `.png`) with attribution and licensing information. Each image is processed with `sharp` to `.webp` format in three sizes (320, 800, and 1280 width).

Bird images are stored and fetched from S3 via CloudFront CDN.

Each image is credited as `{author}, {license label}, via Wikimedia Commons`, with the license label linked to its `href` from `LICENSES` in `src/constants/licenses.ts`. Public domain images have no link (`href` is `null`).

## Scripts

### Run

#### `npm run android`

Runs the app in an Android device or emulator (requires Android Studio).

#### `npm run ios`

Opens the app in iOS Simulator. Includes `WITH_ROZENITE=true` in script to open the TanStack Query Dev Tools plugin from Rozenite in React Dev Tools.

#### `npm start`

Runs `expo start` to start up application with options to run in Expo Go or a simulator.

#### `npm run start:clear`

Runs `expo start` with `--clear` flag to refresh stale code after Metro or package updates, or updating config files.

### Quality

#### `npm run check`

Runs the Biome `check` command to run linter and formatter. Checks for issues, does not fix.

#### `npm run check:fix`

Runs Biome `check` and attempts to fix issues.

#### `npm run format`

Runs Biome formatter and fixes issues.

#### `npm run lint`

Runs Biome linter. Checks for issues, does not fix.

#### `npm run lint:fix`

Runs Biome linter and attempts to fix issues.

#### `npm run prepare`

Runs automatically on `npm install`. Installs Husky git hooks.

#### `npm run typecheck`

Type checker that runs TypeScript compiler `tsc` with `--noEmit` flag.

#### `npm run typecheck:watch`

Runs type checker in watch mode.

#### `npm run typegen`

Generates gitignored type files required to pass type check when clean installing.

#### `npm run postinstall`

`postinstall` is a lifecycle script that automatically runs after `npm install` or `npm ci`.

Runs `npm run typegen`.

#### `npm run validate`

Runs `npm run check`, `npm run typecheck` and `npm run test`.

## Dependencies

#### `npm run deps:check`

Checks when installed packages need to be updated.

#### `npm run deps:fix`

Updates any invalid package versions.

#### `npm run doctor`

Runs [expo-doctor](https://docs.expo.dev/develop/tools/#expo-doctor)

## Testing

Tests use Jest with the `jest-expo` preset and React Native Testing Library.

### Where tests live

| Folder                      | What it covers                                                                                                                                                               |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/__tests__/components/` | Forms, generic `List` and `Details`, the list sort `Toolbar`, `DescriptionList`, `GoBackButton`, `ImageAttribution`, `SplashScreenController`, root navigator error boundary |
| `src/__tests__/constants/`  | `TABLES` row mappers                                                                                                                                                         |
| `src/__tests__/context/`    | Auth context                                                                                                                                                                 |
| `src/__tests__/hooks/`      | `useUser`, `useRestoreTheme`                                                                                                                                                 |
| `src/__tests__/lib/`        | Query key factory, route param validation                                                                                                                                    |
| `src/__tests__/screens/`    | Each route screen                                                                                                                                                            |
| `src/__tests__/services/`   | API wrappers (`auth`, `list`, `details`, `mutate`), validation schemas, error-message mapping                                                                                |
| `src/test/`                 | Not tests: Jest env and setup, test helpers, static data and Appwrite/auth mocks                                                                                             |

`src/test/` holds:

- `env.ts`: fixed `EXPO_PUBLIC_*` values, set before any module loads, so tests don't need a `.env`
- `setup.ts`: the global mocks below
- `query-client.tsx`: `renderWithClient`, `createTestQueryClient` and `createQueryWrapper`
- `fixtures.ts`: static test data, including a default Appwrite row and full bird, bird image, family, order and sighting rows built on it. Every full bird row has at least one image, like the production data. The `_BASE` bird rows have no images and exist only so image rows can point back to their bird. It also has sort options for `services/api` and query key tests; component and screen tests use the real ones from `TABLES[table].sortColumns`.
- `mocks.ts`: Appwrite lists, the list pages built from them (`MOCK_LIST_PAGE_*`), edge-case rows (sighting with no bird, sighting with no notes), `MOCK_USER` and the default auth context
- `flash-list.ts`: `flushFlashList()`, which lets FlashList finish loading inside `act`. Await it once a list's rows are on screen, or React warns about an update to FlashList that wasn't wrapped in `act(...)`. It hangs under fake timers, so it doesn't work in tests that call `renderRouter`.
- `stack-toolbar.tsx`: `MockStackToolbar`, stand-ins for `Stack.Toolbar`, `Menu` and `MenuAction`. The real ones send their items to the native header, which Jest can't render, so tests of the sort menu mock `expo-router`'s `Stack.Toolbar` with these. They render the menu title as text and each action as a radio button that's checked when `isOn` is true.

### Global mocks

`src/test/setup.ts` mocks these modules for every test:

- `react-native-appwrite`: `Client`, `Account`, `TablesDB`, `ID` and `AppwriteException`, plus fakes for `Query` (`select`, `limit`, `cursorAfter`, `orderAsc` and `orderDesc`), `Permission` and `Role` that return the same strings as the real SDK. No test reaches a real Appwrite backend.
- `uniwind`: `Uniwind.setTheme` is a `jest.fn()`, and `useUniwind()` returns the system theme
- `@react-native-async-storage/async-storage`: the package's own in-memory Jest mock, since the native module throws on import in Jest. Tests can override a read with `mockResolvedValueOnce`.
- `components/list/toolbar`: replaced with a component that renders nothing, since `Stack.Toolbar` needs a navigator. `toolbar.test.tsx` and the sort test in `birds.test.tsx` undo this with `jest.unmock` and use `MockStackToolbar`.

Before each test it clears all mocks and empties the AsyncStorage mock's store. After each test it switches back to real timers, because `renderRouter` turns on fake timers and never turns them off, and restores `jest.spyOn` mocks.

`console.error` isn't silenced globally, so unexpected React errors print. Tests that expect an error silence it themselves with `jest.spyOn(console, "error").mockImplementation(() => {})`.

TanStack Query is **not** mocked. Components that use it are rendered inside a real test `QueryClient` with `renderWithClient`, and tests control the data by mocking the `services/api` modules.

The bird search data (`src/constants/bird-search.json`) isn't mocked either. The sighting form looks up bird IDs in it, so a bird fixture used in a form test needs the same `$id` and `commonName` as its row in that file.

`@expo/ui` components, such as the theme switcher's `Picker`, render as native view nodes in Jest. Their text isn't queryable and a `Picker` can't be pressed, so testing one needs an `@expo/ui` mock.

### Testing scripts

#### `npm run test`

Runs Jest once.

#### `npm run test:watch`

Runs Jest in watch mode.

#### `npm run test:coverage`

Creates testing coverage report.

## Quality and Workflow

The project uses Husky and GitHub Actions CI to check code quality. Pull requests are required when pushing code to the GitHub remote repo.

### Pre-commit

Husky runs Biome linter and formatter via `lint-staged` on each code commit. Errors stop the commit.

### Pre-push

On each push, Husky runs `npm run validate`, which runs `npm run check` to check for linting issues, `npm run typecheck` to check the project for TypeScript build issues, then `npm run test` to run the entire test suite. Errors or failed scripts stop the push.

### GitHub Actions `test` workflow

The `test` workflow (`.github/workflows/test.yml`) runs when a PR is opened or updated, and can also be run manually. It runs `npm run check`, `npm run typegen`, `npm run typecheck` and `npm run test`.

It doesn't run on PRs that only change `.husky/`, `assets/`, `README.md`, `CLAUDE.md` or `.gitignore`, so those PRs show no checks.

## Project structure

```text
assets/
├── bird-images/         bird image files (gitignored)
└── icons/               Android sort menu icon
data/                    seed CSVs for Appwrite import (gitignored)
src/
├── app/                 Expo Router screens and layouts
│   ├── index.tsx        redirects to login or the app by auth state
│   ├── +not-found.tsx   unmatched routes
│   ├── (auth)/          login and register, logged-out only
│   └── (app)/(tabs)/    protected tabs: new-sighting, sightings, birds, account
│       └── birds/       bird list and details, plus families/ and orders/ list and details
├── components/
│   ├── common/          GoBackButton, BirdImage, ImageAttribution
│   ├── details/         generic Details, DescriptionList, NotFound
│   ├── forms/           auth-form, sighting-form
│   │   └── inputs/      bird name input with fuzzy search, search results
│   ├── list/            generic List and ListItem, sort Toolbar
│   ├── navigators/      root-navigator with Stack.Protected and the screen error boundary
│   └── ui/              themed primitives, splash, ScreenErrorBoundary, ThemeSwitcher
├── constants/           bird search data, config, sortable columns (db), licenses, messages, navigation, tables, ui
├── context/             auth context
├── hooks/               use-auth, use-user, use-restore-theme
├── lib/                 Appwrite client, QueryClient, query keys, query lifecycle, route param validation
├── services/
│   ├── api/             Appwrite auth, list, details, mutate
│   ├── errors/          Appwrite error to message
│   └── validation/      Zod schemas
├── types/               db, forms, ui
├── utils/               date helpers
├── __tests__/           Jest tests
└── test/                Jest env and setup, test QueryClient, fixtures, mocks, FlashList and Stack.Toolbar helpers
```

See [CLAUDE.md](CLAUDE.md) for coding conventions and how the data layer fits together.

## Roadmap

### MVP 1

Finished 12/2/2026.

### MVP 2

MVP 2 is in active development. The focus of this milestone is displaying production bird data, pagination and sorting of lists, creating new bird data screens, and creating new sightings with bird data.
