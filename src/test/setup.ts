import AsyncStorage from "@react-native-async-storage/async-storage";

// AsyncStorage: the package's in-memory mock. The native module throws on
// import in Jest, so any suite that renders a component using it would fail.
jest.mock("@react-native-async-storage/async-storage", () =>
	require("@react-native-async-storage/async-storage/jest/async-storage-mock"),
);

// Appwrite
jest.mock("react-native-appwrite", () => ({
	Client: jest.fn().mockImplementation(() => ({
		setEndpoint: jest.fn().mockReturnThis(),
		setProject: jest.fn().mockReturnThis(),
		setPlatform: jest.fn().mockReturnThis(),
	})),

	Account: jest.fn().mockImplementation(() => ({
		create: jest.fn(),
		createEmailPasswordSession: jest.fn(),
		deleteSession: jest.fn(),
		get: jest.fn(),
	})),

	TablesDB: jest.fn().mockImplementation(() => ({
		createRow: jest.fn(),
		getRow: jest.fn(),
		listRows: jest.fn(),
	})),

	ID: {
		// Neutral default; tests that assert a specific id override it with mockReturnValueOnce
		unique: jest.fn().mockReturnValue("unique-id"),
	},

	// Query, Permission and Role are pure string builders. The real SDK can't be
	// loaded with jest.requireActual (it pulls in ESM-only mqtt), so these copy
	// the output format of the SDK's implementations for the helpers the app uses.
	Query: {
		select: (attributes: string[]) =>
			JSON.stringify({ method: "select", values: attributes }),
		limit: (limit: number) =>
			JSON.stringify({ method: "limit", values: [limit] }),
		cursorAfter: (rowId: string) =>
			JSON.stringify({ method: "cursorAfter", values: [rowId] }),
		orderAsc: (col: string) =>
			JSON.stringify({ method: "orderAsc", values: [col] }),
		orderDesc: (col: string) =>
			JSON.stringify({ method: "orderDesc", values: [col] }),
	},

	Permission: {
		read: (role: string) => `read("${role}")`,
		update: (role: string) => `update("${role}")`,
		delete: (role: string) => `delete("${role}")`,
	},

	Role: {
		user: (id: string, status = "") =>
			status === "" ? `user:${id}` : `user:${id}/${status}`,
	},

	AppwriteException: class AppwriteException extends Error {
		code: number;
		type: string;

		constructor(message: string, code: number, type: string) {
			super(message);
			this.code = code;
			this.type = type;
		}
	},
}));

// Uniwind
jest.mock("uniwind", () => ({
	Uniwind: {
		setTheme: jest.fn(),
	},
	useUniwind: jest.fn().mockReturnValue({
		theme: "system",
		hasAdaptiveThemes: true,
	}),
	withUniwind: (component: React.ComponentType<unknown>) => component,
}));

// Mock Stack.Toolbar
jest.mock("@/components/list/toolbar", () => ({
	__esModule: true,
	default: () => null,
}));

beforeEach(async () => {
	jest.clearAllMocks();
	// clearAllMocks doesn't empty the mock's store, so saved values would
	// otherwise carry over between tests.
	await AsyncStorage.clear();
});

afterEach(() => {
	// renderRouter turns on fake timers and never turns them off, so later tests
	// in the same file would run with timers that never fire unless advanced.
	jest.useRealTimers();
	// Undo jest.spyOn mocks, such as silencing console.error, so they don't leak
	// into later tests. In Jest 30 this doesn't reset plain jest.fn() mocks.
	jest.restoreAllMocks();
});
