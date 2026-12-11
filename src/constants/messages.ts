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
		actions: {
			back: "Go Back",
			home: "Go Home",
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
			invalidRouteParam: "Invalid route param",
			rowNotFound: "That resource doesn't exist",
			unknown: "An unknown exception occurred.",
		},
		loading: "Loading...",
		/** Details screen heading, e.g. "Bird Details: Green Heron". */
		detailsHeading: (title: string, name: string) => `${title}: ${name}`,
	},
	auth: {
		titles: {
			login: "Sign in",
			register: "Create a new account",
		},
		fields: {
			email: "email",
			password: "password",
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
			passwordTooLong: "Password must be less than 128 characters.",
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
		links: {
			viewAll: "View all sightings",
		},
		empty: {
			bird: "Unknown bird",
			list: "You have not created any sightings!",
			notes: "No notes",
		},
		errors: {
			invalidDate: "Invalid date range.",
			nameRequired: "Name is required.",
			notesTooLong: "Note must be less than 150 characters.",
			notFound: "That sighting does not exist",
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
		errors: {
			notFound: "That family does not exist",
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
		errors: {
			notFound: "That family does not exist",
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
		errors: {
			notFound: "That family does not exist",
		},
	},
	account: {
		tabs: {
			index: "Account",
		},
		titles: {
			index: "My Account",
		},
		body: "Show account and profile info. Session options.",
		actions: {
			logout: "Log out",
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
		actions: {
			retry: "Try again",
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
