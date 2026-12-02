import { Query } from "react-native-appwrite";
import { CONFIG } from "@/constants/config";
import { tablesDB } from "@/lib/appwrite";
import { getListData } from "@/services/api/list";
import {
	MOCK_APPWRITE_LIST_BIRDS,
	MOCK_APPWRITE_LIST_SIGHTINGS,
} from "@/test/mocks";

const mockListRows = jest.mocked(tablesDB.listRows);

describe("getListData", () => {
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

	test("requests birds and receives expected data", async () => {
		mockListRows.mockResolvedValueOnce(MOCK_APPWRITE_LIST_BIRDS);

		const result = await getListData("birds");

		expect(mockListRows).toHaveBeenCalledTimes(1);
		expect(mockListRows).toHaveBeenCalledWith({
			databaseId: CONFIG.DATABASE_ID,
			tableId: CONFIG.BIRDS_TABLE_ID,
			queries: [Query.select(["*"])],
		});
		expect(result).toEqual(MOCK_APPWRITE_LIST_BIRDS);
	});
});
