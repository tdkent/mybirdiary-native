import { AppwriteException, Query } from "react-native-appwrite";
import { CONFIG } from "@/constants/config";
import { MESSAGES } from "@/constants/messages";
import { UI } from "@/constants/ui";
import { tablesDB } from "@/lib/appwrite";
import { getListData } from "@/services/api/list";
import {
	BIRD_FAMILY_OR_ORDER_SORT_COLUMN,
	BIRD_GREAT_BLUE_HERON,
	BIRD_GREEN_HERON,
	BIRD_SORT_COLUMN,
	SIGHTING_GREAT_BLUE_HERON,
	SIGHTING_SORT_COLUMN,
} from "@/test/fixtures";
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

		const result = await getListData({
			table: "birds",
			pageParam: null,
			sort: BIRD_SORT_COLUMN,
		});

		expect(mockListRows).toHaveBeenCalledTimes(1);
		expect(mockListRows).toHaveBeenCalledWith({
			databaseId: CONFIG.DATABASE_ID,
			tableId: CONFIG.BIRDS_TABLE_ID,
			queries: [
				Query.select(["*", "birdImages.*"]),
				Query.limit(UI.list.limit),
				Query.orderAsc(BIRD_SORT_COLUMN.col),
			],
		});
		expect(result).toEqual({ result: MOCK_APPWRITE_LIST_BIRDS, lastId: null });
	});

	test("requests bird families and receives expected data", async () => {
		mockListRows.mockResolvedValueOnce(MOCK_APPWRITE_LIST_BIRD_FAMILIES);

		const result = await getListData({
			table: "birdFamilies",
			pageParam: null,
			sort: BIRD_FAMILY_OR_ORDER_SORT_COLUMN,
		});

		expect(mockListRows).toHaveBeenCalledTimes(1);
		expect(mockListRows).toHaveBeenCalledWith({
			databaseId: CONFIG.DATABASE_ID,
			tableId: CONFIG.BIRD_FAMILIES_TABLE_ID,
			queries: [
				Query.select(["*"]),
				Query.limit(UI.list.limit),
				Query.orderAsc(BIRD_FAMILY_OR_ORDER_SORT_COLUMN.col),
			],
		});
		expect(result).toEqual({
			result: MOCK_APPWRITE_LIST_BIRD_FAMILIES,
			lastId: null,
		});
	});

	test("requests bird orders and receives expected data", async () => {
		mockListRows.mockResolvedValueOnce(MOCK_APPWRITE_LIST_BIRD_ORDERS);

		const result = await getListData({
			table: "birdOrders",
			pageParam: null,
			sort: BIRD_FAMILY_OR_ORDER_SORT_COLUMN,
		});

		expect(mockListRows).toHaveBeenCalledTimes(1);
		expect(mockListRows).toHaveBeenCalledWith({
			databaseId: CONFIG.DATABASE_ID,
			tableId: CONFIG.BIRD_ORDERS_TABLE_ID,
			queries: [
				Query.select(["*"]),
				Query.limit(UI.list.limit),
				Query.orderAsc(BIRD_FAMILY_OR_ORDER_SORT_COLUMN.col),
			],
		});
		expect(result).toEqual({
			result: MOCK_APPWRITE_LIST_BIRD_ORDERS,
			lastId: null,
		});
	});

	test("requests sightings and receives expected data", async () => {
		mockListRows.mockResolvedValueOnce(MOCK_APPWRITE_LIST_SIGHTINGS);

		const result = await getListData({
			table: "sightings",
			pageParam: null,
			sort: SIGHTING_SORT_COLUMN,
		});

		expect(mockListRows).toHaveBeenCalledTimes(1);
		expect(mockListRows).toHaveBeenCalledWith({
			databaseId: CONFIG.DATABASE_ID,
			tableId: CONFIG.SIGHTINGS_TABLE_ID,
			queries: [
				Query.select(["*", "bird.*"]),
				Query.limit(UI.list.limit),
				Query.orderDesc(SIGHTING_SORT_COLUMN.col),
				Query.orderDesc("$id"),
			],
		});
		expect(result).toEqual({
			result: MOCK_APPWRITE_LIST_SIGHTINGS,
			lastId: null,
		});
	});

	test("fetch failed error throws with correct message", async () => {
		mockListRows.mockRejectedValueOnce(new Error("fetch failed"));

		await expect(
			getListData({
				table: "birds",
				pageParam: null,
				sort: BIRD_SORT_COLUMN,
			}),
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

		mockListRows.mockRejectedValueOnce(
			new AppwriteException("xxx", code, type),
		);

		await expect(
			getListData({
				table: "sightings",
				pageParam: null,
				sort: SIGHTING_SORT_COLUMN,
			}),
		).rejects.toThrow(msg);
	});

	describe("InfiniteQuery", () => {
		test("pageParam is null if end of list is reached", async () => {
			mockListRows.mockResolvedValueOnce({
				rows: new Array(UI.list.limit - 1).fill(BIRD_GREEN_HERON),
				total: UI.list.limit - 1,
			});

			const { lastId } = await getListData({
				table: "birds",
				pageParam: BIRD_GREEN_HERON.$id,
				sort: BIRD_SORT_COLUMN,
			});

			expect(lastId).toBeNull();
		});

		test("returns the last row's $id as lastId when the page is full", async () => {
			const birds = [
				...new Array(UI.list.limit - 1).fill(BIRD_GREEN_HERON),
				// make sure last element has a different id
				BIRD_GREAT_BLUE_HERON,
			];

			mockListRows.mockResolvedValueOnce({
				rows: birds,
				total: UI.list.limit,
			});

			const { lastId } = await getListData({
				table: "birds",
				pageParam: null,
				sort: BIRD_SORT_COLUMN,
			});

			expect(lastId).toBe(BIRD_GREAT_BLUE_HERON.$id);
		});

		test("adds a cursorAfter query when pageParam is a row id", async () => {
			mockListRows.mockResolvedValueOnce(MOCK_APPWRITE_LIST_SIGHTINGS);

			await getListData({
				table: "sightings",
				pageParam: SIGHTING_GREAT_BLUE_HERON.$id,
				sort: SIGHTING_SORT_COLUMN,
			});

			expect(mockListRows).toHaveBeenCalledWith({
				databaseId: CONFIG.DATABASE_ID,
				tableId: CONFIG.SIGHTINGS_TABLE_ID,
				queries: [
					Query.select(["*", "bird.*"]),
					Query.limit(UI.list.limit),
					Query.orderDesc(SIGHTING_SORT_COLUMN.col),
					Query.orderDesc("$id"),
					Query.cursorAfter(SIGHTING_GREAT_BLUE_HERON.$id),
				],
			});
		});
	});
});
