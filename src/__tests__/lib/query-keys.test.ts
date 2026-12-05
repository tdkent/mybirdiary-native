import { queryKeys } from "@/lib/query-keys";
import {
	BIRD_GREEN_HERON,
	SIGHTING_GREEN_HERON,
	USER_ID,
} from "@/test/fixtures";

describe("queryKeys factory", () => {
	describe("sightings", () => {
		test("returns correct sightings list query key", () => {
			const key = queryKeys.list({ table: "sightings", userId: USER_ID });

			expect(key).toStrictEqual(["sightings", USER_ID, "list"]);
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
			const key = queryKeys.list({ table: "birds", userId: USER_ID });

			expect(key).toStrictEqual(["birds", "list"]);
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
			const key = queryKeys.list({ table: "birds" });

			expect(key).toStrictEqual(["birds", "list"]);
		});

		test("returns correct bird details query key without a user", () => {
			const key = queryKeys.detail({
				table: "birds",
				rowId: BIRD_GREEN_HERON.$id,
			});

			expect(key).toStrictEqual(["birds", "detail", BIRD_GREEN_HERON.$id]);
		});
	});

	describe("all", () => {
		test.each([
			{ table: "sightings" as const, userId: USER_ID },
			{ table: "birds" as const, userId: undefined },
		])("is a prefix of $table list and detail keys", ({ table, userId }) => {
			const all = queryKeys.all({ table, userId });

			expect(queryKeys.list({ table, userId }).slice(0, all.length)).toEqual(
				all,
			);
			expect(
				queryKeys
					.detail({ table, userId, rowId: SIGHTING_GREEN_HERON.$id })
					.slice(0, all.length),
			).toEqual(all);
		});
	});
});
