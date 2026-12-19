import type { Models } from "react-native-appwrite";
import type { Auth } from "@/context/auth-context";
import {
	BIRD_FAMILY_ACCIPITRIDAE,
	BIRD_FAMILY_ARDEIDAE,
	BIRD_GREAT_BLUE_HERON,
	BIRD_GREEN_HERON,
	BIRD_ORDER_ACCIPITRIFORMES,
	BIRD_ORDER_PELECANIFORMES,
	SIGHTING_GREAT_BLUE_HERON,
	SIGHTING_GREEN_HERON,
	USER_EMAIL,
	USER_ID,
} from "@/test/fixtures";
import type { Sighting } from "@/types/db";

/* ── Auth ──────────────────────────────────────────── */

/** Appwrite user */
export const MOCK_USER: Models.User<Models.Preferences> = Object.freeze({
	$id: USER_ID,
	$createdAt: "2026-10-01T00:00:00.000+00:00",
	$updatedAt: "2026-11-01T00:00:00.000+00:00",
	registration: "2026-10-01T00:00:00.000+00:00",
	accessedAt: "2026-11-21T00:00:00.000+00:00",
	name: "",
	status: true,
	labels: [],
	passwordUpdate: "",
	email: USER_EMAIL,
	phone: "",
	emailVerification: false,
	phoneVerification: false,
	mfa: false,
	targets: [],
	prefs: {},
});

/** Auth context default value */
export const MOCK_DEFAULT_AUTH_CONTEXT: Auth = Object.freeze({
	authError: null,
	logoutError: null,
	isAuthChecked: false,
	isLoading: false,
	login: () => {},
	logout: () => {},
	register: () => {},
	setAuthError: () => {},
	user: null,
});

/* ── Appwrite ──────────────────────────────────────────── */

/** Appwrite list with no rows */
export const MOCK_EMPTY_APPWRITE_LIST = Object.freeze({
	rows: [],
	total: 0,
});

/** Appwrite row with Sighting data */
export const MOCK_SIGHTING_ROW_WITH_NULL_BIRD: Sighting = Object.freeze({
	...SIGHTING_GREEN_HERON,
	bird: null,
});

/** Appwrite row with Sighting data with empty description */
export const MOCK_SIGHTING_ROW_WITH_NULL_NOTES: Sighting = Object.freeze({
	...SIGHTING_GREEN_HERON,
	notes: null,
});

/** Appwrite list with 2 sightings */
export const MOCK_APPWRITE_LIST_SIGHTINGS = Object.freeze({
	rows: [SIGHTING_GREEN_HERON, SIGHTING_GREAT_BLUE_HERON],
	total: 2,
});

/** Appwrite list with 2 birds */
export const MOCK_APPWRITE_LIST_BIRDS = Object.freeze({
	rows: [BIRD_GREEN_HERON, BIRD_GREAT_BLUE_HERON],
	total: 2,
});

/** Appwrite list with 1 bird, unlike the 2-bird list */
export const MOCK_APPWRITE_LIST_ONE_BIRD = Object.freeze({
	rows: [BIRD_GREAT_BLUE_HERON],
	total: 1,
});

/** Appwrite list with 2 bird families */
export const MOCK_APPWRITE_LIST_BIRD_FAMILIES = Object.freeze({
	rows: [BIRD_FAMILY_ARDEIDAE, BIRD_FAMILY_ACCIPITRIDAE],
	total: 2,
});

/** Appwrite list with 2 bird orders */
export const MOCK_APPWRITE_LIST_BIRD_ORDERS = Object.freeze({
	rows: [BIRD_ORDER_ACCIPITRIFORMES, BIRD_ORDER_PELECANIFORMES],
	total: 2,
});

/* ── List pages (getListData results) ──────────────────── */

/** One `getListData` page; `lastId: null` means it's the last page. */
const listPage = <T>(result: T, lastId: string | null = null) =>
	Object.freeze({ result, lastId });

/** List page with no rows */
export const MOCK_EMPTY_LIST_PAGE = listPage(MOCK_EMPTY_APPWRITE_LIST);

/** List page with 2 birds */
export const MOCK_LIST_PAGE_BIRDS = listPage(MOCK_APPWRITE_LIST_BIRDS);

/** List page with 1 bird, for telling a refetch apart from the first load */
export const MOCK_LIST_PAGE_ONE_BIRD = listPage(MOCK_APPWRITE_LIST_ONE_BIRD);

/** List page with 2 bird families */
export const MOCK_LIST_PAGE_BIRD_FAMILIES = listPage(
	MOCK_APPWRITE_LIST_BIRD_FAMILIES,
);

/** List page with 2 bird orders */
export const MOCK_LIST_PAGE_BIRD_ORDERS = listPage(
	MOCK_APPWRITE_LIST_BIRD_ORDERS,
);

/** List page with 2 sightings */
export const MOCK_LIST_PAGE_SIGHTINGS = listPage(MOCK_APPWRITE_LIST_SIGHTINGS);
