import { validateRouteParams } from "@/lib/validate-route-param";
import {
	BIRD_ORDER_ACCIPITRIFORMES,
	DEFAULT_APPWRITE_ROW,
} from "@/test/fixtures";
import type { TableName } from "@/types/db";

type RouteParamId = string | string[] | undefined;

/** 20-char ID in the `ID.unique()` format. */
const APPWRITE_ID = DEFAULT_APPWRITE_ROW.$id;
/** v4 UUID, the format of seeded rows. */
const UUID_V4 = BIRD_ORDER_ACCIPITRIFORMES.$id;
/** v5 UUID, the format of `bird_images` rows. */
const UUID_V5 = "477b0a13-4640-5090-aeb4-1b29ceadc183";

const SEEDED_TABLES: TableName[] = ["birds", "birdFamilies", "birdOrders"];

describe("validateRouteParams", () => {
	describe("sightings", () => {
		const invalidIds: RouteParamId[] = [
			undefined,
			[APPWRITE_ID],
			"",
			"x".repeat(19),
			"x".repeat(21),
			"x".repeat(20),
			APPWRITE_ID.toUpperCase(),
			`${APPWRITE_ID.slice(0, 19)}/`,
			UUID_V4,
		];

		test.each(invalidIds)("returns null for id %p", (id) => {
			expect(validateRouteParams({ id, table: "sightings" })).toBeNull();
		});

		test("returns the id for a 20-character Appwrite id", () => {
			expect(validateRouteParams({ id: APPWRITE_ID, table: "sightings" })).toBe(
				APPWRITE_ID,
			);
		});
	});

	describe.each(SEEDED_TABLES)("%s", (table) => {
		const invalidIds: RouteParamId[] = [
			undefined,
			[UUID_V4],
			"",
			"not-a-uuid",
			APPWRITE_ID,
			UUID_V5,
			UUID_V4.toUpperCase().replace(/-/g, ""),
		];

		test.each(invalidIds)("returns null for id %p", (id) => {
			expect(validateRouteParams({ id, table })).toBeNull();
		});

		test("returns the id for a v4 UUID", () => {
			expect(validateRouteParams({ id: UUID_V4, table })).toBe(UUID_V4);
		});
	});
});
