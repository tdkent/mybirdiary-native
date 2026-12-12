/**
 * Appwrite env vars for Jest.
 * Runs via `setupFiles`, before any module is loaded
 */
Object.assign(process.env, {
	EXPO_PUBLIC_APPWRITE_ENDPOINT: "https://appwrite.test/v1",
	EXPO_PUBLIC_APPWRITE_PLATFORM: "com.test.mybirdiary",
	EXPO_PUBLIC_APPWRITE_PROJECT_ID: "test-project-id",
	EXPO_PUBLIC_DATABASE_ID: "test-database-id",
	EXPO_PUBLIC_BIRDS_TABLE_ID: "test-birds-table-id",
	EXPO_PUBLIC_BIRD_FAMILIES_TABLE_ID: "test-bird-families-table-id",
	EXPO_PUBLIC_BIRD_ORDERS_TABLE_ID: "test-bird-orders-table-id",
	EXPO_PUBLIC_SIGHTINGS_TABLE_ID: "test-sightings-table-id",
	EXPO_PUBLIC_CDN_URL: "https://example.cloudfront.net",
});
