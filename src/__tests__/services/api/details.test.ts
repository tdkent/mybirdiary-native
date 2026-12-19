import { AppwriteException, Query } from "react-native-appwrite";
import { CONFIG } from "@/constants/config";
import { MESSAGES } from "@/constants/messages";
import { tablesDB } from "@/lib/appwrite";
import { getDetailsData } from "@/services/api/details";
import {
	BIRD_FAMILY_ARDEIDAE,
	BIRD_GREEN_HERON,
	BIRD_ORDER_PELECANIFORMES,
	SIGHTING_GREEN_HERON,
} from "@/test/fixtures";

const mockGetRow = jest.mocked(tablesDB.getRow);

describe("getDetailsData", () => {
	test("requests bird details and receives expected data", async () => {
		mockGetRow.mockResolvedValueOnce(BIRD_GREEN_HERON);

		const result = await getDetailsData({
			table: "birds",
			rowId: BIRD_GREEN_HERON.$id,
		});

		expect(mockGetRow).toHaveBeenCalledTimes(1);
		expect(mockGetRow).toHaveBeenCalledWith({
			databaseId: CONFIG.DATABASE_ID,
			tableId: CONFIG.BIRDS_TABLE_ID,
			rowId: BIRD_GREEN_HERON.$id,
			queries: [
				Query.select([
					"*",
					"birdFamily.*",
					"birdFamily.birdOrder.*",
					"birdImages.*",
				]),
			],
		});
		expect(result).toEqual(BIRD_GREEN_HERON);
	});

	test("requests bird family details and receives expected data", async () => {
		mockGetRow.mockResolvedValueOnce(BIRD_FAMILY_ARDEIDAE);

		const result = await getDetailsData({
			table: "birdFamilies",
			rowId: BIRD_FAMILY_ARDEIDAE.$id,
		});

		expect(mockGetRow).toHaveBeenCalledTimes(1);
		expect(mockGetRow).toHaveBeenCalledWith({
			databaseId: CONFIG.DATABASE_ID,
			tableId: CONFIG.BIRD_FAMILIES_TABLE_ID,
			rowId: BIRD_FAMILY_ARDEIDAE.$id,
			queries: [Query.select(["*", "birdOrder.*"])],
		});
		expect(result).toEqual(BIRD_FAMILY_ARDEIDAE);
	});

	test("requests bird order details and receives expected data", async () => {
		mockGetRow.mockResolvedValueOnce(BIRD_ORDER_PELECANIFORMES);

		const result = await getDetailsData({
			table: "birdOrders",
			rowId: BIRD_ORDER_PELECANIFORMES.$id,
		});

		expect(mockGetRow).toHaveBeenCalledTimes(1);
		expect(mockGetRow).toHaveBeenCalledWith({
			databaseId: CONFIG.DATABASE_ID,
			tableId: CONFIG.BIRD_ORDERS_TABLE_ID,
			rowId: BIRD_ORDER_PELECANIFORMES.$id,
			queries: [Query.select(["*"])],
		});
		expect(result).toEqual(BIRD_ORDER_PELECANIFORMES);
	});

	test("requests sighting details and receives expected data", async () => {
		mockGetRow.mockResolvedValueOnce(SIGHTING_GREEN_HERON);

		const result = await getDetailsData({
			table: "sightings",
			rowId: SIGHTING_GREEN_HERON.$id,
		});

		expect(mockGetRow).toHaveBeenCalledTimes(1);
		expect(mockGetRow).toHaveBeenCalledWith({
			databaseId: CONFIG.DATABASE_ID,
			tableId: CONFIG.SIGHTINGS_TABLE_ID,
			rowId: SIGHTING_GREEN_HERON.$id,
			queries: [Query.select(["*", "bird.*"])],
		});
		expect(result).toEqual(SIGHTING_GREEN_HERON);
	});

	test("fetch failed error throws with correct message", async () => {
		mockGetRow.mockRejectedValueOnce(new Error("fetch failed"));

		await expect(
			getDetailsData({ table: "birds", rowId: BIRD_GREEN_HERON.$id }),
		).rejects.toThrow(MESSAGES.common.errors.fetchFailed);
	});

	test.each([
		{
			type: "general_unauthorized_scope",
			code: 401,
			msg: MESSAGES.auth.errors.unauthorized,
		},
		{
			type: "some_other_type",
			code: 400,
			msg: MESSAGES.common.errors.appwriteUnexpected,
		},
	])("$type error throws with correct message", async ({ type, code, msg }) => {
		global.console = {
			...console,
			error: jest.fn(),
		};

		mockGetRow.mockRejectedValueOnce(new AppwriteException("xxx", code, type));

		await expect(
			getDetailsData({ table: "sightings", rowId: SIGHTING_GREEN_HERON.$id }),
		).rejects.toThrow(msg);
	});
});
