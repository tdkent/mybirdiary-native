import { UI } from "@/constants/ui";

/**
 * User-facing strings, grouped by feature. Table features use their
 * `TableName` as the key, so generic components can read `MESSAGES[table]`.
 *
 * Each feature uses these sub-keys, in this order:
 * - `tabs`: tab bar labels, keyed by screen.
 * - `titles`: screen titles, keyed by screen. Used for the Stack header and the
 *   on-screen heading.
 * - `body`: a screen's intro text.
 * - `fields`: input and description list labels.
 * - `actions`: button text.
 * - `links`: link text.
 * - `empty`: fallbacks for missing data.
 * - `errors`: error messages.
 *
 * `common` holds strings shared across features. It uses the same sub-keys, and
 * can also hold one-off strings that don't fit any of them at its top level.
 */
export const MESSAGES = {
	common: {
		fields: {
			commonName: "Common Name",
			date: "Date",
			description: "Description",
			family: "Family",
			notes: "Notes",
			order: "Order",
			scientificName: "Scientific Name",
			species: "Species",
		},
		sort: {
			title: "Sort By",
			commonNameAsc: "Common Name (A-Z)",
			commonNameDesc: "Common Name (Z-A)",
			scientificNameAsc: "Scientific Name (A-Z)",
			scientificNameDesc: "Scientific Name (Z-A)",
			sightingDateAsc: "Sighting Date (Old-New)",
			sightingDateDesc: "Sighting Date (New-Old)",
		},
		actions: {
			back: "Go Back",
			home: "Go Home",
			retry: "Try again",
			submit: "Submit",
			submitting: "Submitting...",
		},
		empty: {
			list: "No data to show.",
		},
		errors: {
			appwriteUnexpected: "A server error occurred.",
			fetchFailed:
				"Unable to reach the server. Please check your connection or try again in a moment.",
			rowNotFound: "That resource doesn't exist",
			unknown: "An unknown exception occurred.",
		},
		loading: "Loading...",
		/** Details screen heading, e.g. "Bird Details: Green Heron". */
		detailsHeading: (title: string, name: string) => `${title}: ${name}`,
		/** Source suffix of an image credit, after the author and license. */
		imageSource: "via Wikimedia Commons",
	},
	auth: {
		titles: {
			login: "Sign in",
			register: "Create a new account",
		},
		fields: {
			email: "Email",
			password: "Password",
		},
		links: {
			haveAccount: "Already a member?",
			noAccount: "Don't have an account?",
			signIn: "Sign in",
			signUp: "Sign up",
		},
		errors: {
			alreadyRegistered: "Email already registered. Sign in?",
			authError: "An authentication error occurred.",
			incorrectCredentials:
				"Email or password are incorrect. Please try again.",
			invalidCredentials: "Invalid email or password.",
			invalidEmail: "Please enter a valid email.",
			passwordTooShort: "Password must be at least 8 characters.",
			passwordTooLong: "Password must be 128 characters or fewer.",
			unauthorized: "Your session has expired. Please sign in again.",
		},
	},
	sightings: {
		tabs: {
			index: "Sightings",
			new: "New Sighting",
		},
		titles: {
			index: "My Sightings",
			details: "Sighting Details",
			new: "Create a New Sighting",
		},
		fields: {
			selectBird: "Select a bird:",
		},
		links: {
			viewAll: "View all sightings",
		},
		empty: {
			bird: "Unknown bird",
			list: "You have not created any sightings!",
			notes: "No notes",
			search: "No birds found.",
		},
		errors: {
			invalidBird: "Please select a valid bird.",
			invalidDate: "Invalid date range.",
			notesTooLong: `Note must be ${UI.validation.notesCharLimit} characters or fewer.`,
		},
	},
	birds: {
		tabs: {
			index: "Birds",
		},
		titles: {
			index: "Birdpedia",
			details: "Bird Details",
		},
		links: {
			viewAll: "View all birds",
		},
	},
	birdFamilies: {
		titles: {
			index: "Bird Families",
			details: "Bird Family Details",
		},
		links: {
			viewAll: "View all families",
		},
	},
	birdOrders: {
		titles: {
			index: "Bird Orders",
			details: "Bird Order Details",
		},
		links: {
			viewAll: "View all orders",
		},
	},
	account: {
		tabs: {
			index: "Account",
		},
		titles: {
			index: "My Account",
			settings: "Settings",
		},
		body: "Show account and profile info. Session options.",
		fields: {
			colorTheme: "Color Theme",
			lightTheme: "Light",
			darkTheme: "Dark",
			systemTheme: "System",
		},
		actions: {
			logout: "Log out",
		},
		errors: {
			themeStorage: "There was an error updating the color theme.",
		},
	},
	notFound: {
		titles: {
			index: "Not Found",
		},
		body: "Sorry, this page doesn't exist.",
	},
	errorBoundary: {
		titles: {
			index: "Something went wrong",
		},
	},
} as const;

/** Map Appwrite error types to UI messages. */
export const APPWRITE_ERROR_MESSAGES = {
	general_argument_invalid: MESSAGES.auth.errors.invalidCredentials,
	general_unauthorized_scope: MESSAGES.auth.errors.unauthorized,
	row_not_found: MESSAGES.common.errors.rowNotFound,
	user_already_exists: MESSAGES.auth.errors.alreadyRegistered,
	user_invalid_credentials: MESSAGES.auth.errors.incorrectCredentials,
} as const;

// Create type matching `APPWRITE_ERROR_MESSAGES` object's keys.
export type AppwriteErrorMessage = keyof typeof APPWRITE_ERROR_MESSAGES;
