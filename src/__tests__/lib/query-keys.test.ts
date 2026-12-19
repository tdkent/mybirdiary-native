import { TABLES } from "@/constants/tables";
import { queryKeys } from "@/lib/query-keys";
import {
	BIRD_GREEN_HERON,
	BIRD_SORT_COLUMN,
	SIGHTING_GREEN_HERON,
	SIGHTING_SORT_COLUMN,
	USER_ID,
} from "@/test/fixtures";

describe("queryKeys factory", () => {
	describe("sightings", () => {
		test("returns correct sightings list query key", () => {
			const key = queryKeys.list({
				table: "sightings",
				userId: USER_ID,
				sort: SIGHTING_SORT_COLUMN,
			});

			expect(key).toStrictEqual([
				"sightings",
				USER_ID,
				"list",
				{ sort: SIGHTING_SORT_COLUMN.id },
			]);
		});
		test("returns correct sighting details query key", () => {
			const key = queryKeys.detail({
				table: "sightings",
				userId: USER_ID,
				rowId: SIGHTING_GREEN_HERON.$id,
			});

			expect(key).toStrictEqual([
				"sightings",
				USER_ID,
				"detail",
				SIGHTING_GREEN_HERON.$id,
			]);
		});
	});

	describe("birds", () => {
		test("returns correct birds list query key", () => {
			const key = queryKeys.list({
				table: "birds",
				userId: USER_ID,
				sort: BIRD_SORT_COLUMN,
			});

			expect(key).toStrictEqual([
				"birds",
				"list",
				{ sort: BIRD_SORT_COLUMN.id },
			]);
		});

		test("returns correct bird details query key", () => {
			const key = queryKeys.detail({
				table: "birds",
				userId: USER_ID,
				rowId: BIRD_GREEN_HERON.$id,
			});

			expect(key).toStrictEqual(["birds", "detail", BIRD_GREEN_HERON.$id]);
		});

		test("returns correct birds list query key without a user", () => {
			const key = queryKeys.list({
				table: "birds",
				sort: BIRD_SORT_COLUMN,
			});

			expect(key).toStrictEqual([
				"birds",
				"list",
				{ sort: BIRD_SORT_COLUMN.id },
			]);
		});

		test("returns correct bird details query key without a user", () => {
			const key = queryKeys.detail({
				table: "birds",
				rowId: BIRD_GREEN_HERON.$id,
			});

			expect(key).toStrictEqual(["birds", "detail", BIRD_GREEN_HERON.$id]);
		});
	});

	describe("birdOrders", () => {
		test("omits a given userId from keys of a non-user-scoped table", () => {
			expect(
				queryKeys.all({ table: "birdOrders", userId: USER_ID }),
			).toStrictEqual(["birdOrders"]);
		});
	});

	describe("lists", () => {
		test("returns the sightings list prefix without a sort", () => {
			expect(
				queryKeys.lists({ table: "sightings", userId: USER_ID }),
			).toStrictEqual(["sightings", USER_ID, "list"]);
		});

		test("returns the birds list prefix without a user", () => {
			expect(queryKeys.lists({ table: "birds" })).toStrictEqual([
				"birds",
				"list",
			]);
		});

		test("is a prefix of list keys in every sort order", () => {
			const lists = queryKeys.lists({ table: "sightings", userId: USER_ID });

			for (const sort of TABLES.sightings.sortColumns) {
				expect(
					queryKeys
						.list({ table: "sightings", userId: USER_ID, sort })
						.slice(0, lists.length),
				).toEqual(lists);
			}
		});
	});

	describe("all", () => {
		test.each([
			{ table: "sightings" as const, userId: USER_ID },
			{ table: "birds" as const, userId: undefined },
			{ table: "birdOrders" as const, userId: USER_ID },
		])("is a prefix of $table list and detail keys", ({ table, userId }) => {
			const all = queryKeys.all({ table, userId });

			expect(queryKeys.lists({ table, userId }).slice(0, all.length)).toEqual(
				all,
			);
			expect(
				queryKeys
					.list({ table, userId, sort: BIRD_SORT_COLUMN })
					.slice(0, all.length),
			).toEqual(all);
			expect(
				queryKeys
					.detail({ table, userId, rowId: SIGHTING_GREEN_HERON.$id })
					.slice(0, all.length),
			).toEqual(all);
		});
	});
});
