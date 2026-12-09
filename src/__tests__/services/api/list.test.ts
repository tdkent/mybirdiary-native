import { AppwriteException, Query } from "react-native-appwrite";
import { CONFIG } from "@/constants/config";
import { ERROR_MESSAGES } from "@/constants/messages";
import { tablesDB } from "@/lib/appwrite";
import { getListData } from "@/services/api/list";
import {
	MOCK_APPWRITE_LIST_BIRD_FAMILIES,
	MOCK_APPWRITE_LIST_BIRD_ORDERS,
	MOCK_APPWRITE_LIST_BIRDS,
	MOCK_APPWRITE_LIST_SIGHTINGS,
} from "@/test/mocks";

const mockListRows = jest.mocked(tablesDB.listRows);

describe("getListData", () => {
	test("requests birds and receives expected data", async () => {
		mockListRows.mockResolvedValueOnce(MOCK_APPWRITE_LIST_BIRDS);

		const result = await getListData("birds");

		expect(mockListRows).toHaveBeenCalledTimes(1);
		expect(mockListRows).toHaveBeenCalledWith({
			databaseId: CONFIG.DATABASE_ID,
			tableId: CONFIG.BIRDS_TABLE_ID,
			queries: [Query.select(["*", "birdFamily.*", "birdFamily.birdOrder.*"])],
		});
		expect(result).toEqual(MOCK_APPWRITE_LIST_BIRDS);
	});

	test("requests bird families and receives expected data", async () => {
		mockListRows.mockResolvedValueOnce(MOCK_APPWRITE_LIST_BIRD_FAMILIES);

		const result = await getListData("birdFamilies");

		expect(mockListRows).toHaveBeenCalledTimes(1);
		expect(mockListRows).toHaveBeenCalledWith({
			databaseId: CONFIG.DATABASE_ID,
			tableId: CONFIG.BIRD_FAMILIES_TABLE_ID,
			queries: [Query.select(["*", "birdOrder.*"])],
		});
		expect(result).toEqual(MOCK_APPWRITE_LIST_BIRD_FAMILIES);
	});

	test("requests bird orders and receives expected data", async () => {
		mockListRows.mockResolvedValueOnce(MOCK_APPWRITE_LIST_BIRD_ORDERS);

		const result = await getListData("birdOrders");

		expect(mockListRows).toHaveBeenCalledTimes(1);
		expect(mockListRows).toHaveBeenCalledWith({
			databaseId: CONFIG.DATABASE_ID,
			tableId: CONFIG.BIRD_ORDERS_TABLE_ID,
			queries: [Query.select(["*"])],
		});
		expect(result).toEqual(MOCK_APPWRITE_LIST_BIRD_ORDERS);
	});

	test("requests sightings and receives expected data", async () => {
		mockListRows.mockResolvedValueOnce(MOCK_APPWRITE_LIST_SIGHTINGS);

		const result = await getListData("sightings");

		expect(mockListRows).toHaveBeenCalledTimes(1);
		expect(mockListRows).toHaveBeenCalledWith({
			databaseId: CONFIG.DATABASE_ID,
			tableId: CONFIG.SIGHTINGS_TABLE_ID,
			queries: [Query.select(["*", "bird.*"])],
		});
		expect(result).toEqual(MOCK_APPWRITE_LIST_SIGHTINGS);
	});

	test("fetch failed error throws with correct message", async () => {
		mockListRows.mockRejectedValueOnce(new Error("fetch failed"));

		await expect(getListData("birds")).rejects.toThrow(
			ERROR_MESSAGES.FETCH_FAILED,
		);
	});

	test.each([
		{
			type: "general_unauthorized_scope",
			code: 401,
			msg: ERROR_MESSAGES.UNAUTHORIZED,
		},
		{
			type: "some_other_type",
			code: 400,
			msg: ERROR_MESSAGES.APPWRITE_UNEXPECTED,
		},
	])("$type error throws with correct message", async ({ type, code, msg }) => {
		mockListRows.mockRejectedValueOnce(
			new AppwriteException("xxx", code, type),
		);

		await expect(getListData("sightings")).rejects.toThrow(msg);
	});
});
