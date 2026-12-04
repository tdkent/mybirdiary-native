import type { Models } from "react-native-appwrite";
import type { Auth } from "@/context/auth-context";
import {
	BIRD_GREEN_HERON,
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
export const MOCK_SIGHTING_ROW_WITH_EMPTY_DESCRIPTION: Sighting = Object.freeze(
	{
		...SIGHTING_GREEN_HERON,
		description: "",
	},
);

/** Appwrite list with 1 sighting result */
export const MOCK_APPWRITE_LIST_SIGHTINGS = Object.freeze({
	rows: [SIGHTING_GREEN_HERON],
	total: 1,
});

/** Appwrite list with 1 bird result */
export const MOCK_APPWRITE_LIST_BIRDS = Object.freeze({
	rows: [BIRD_GREEN_HERON],
	total: 1,
});
