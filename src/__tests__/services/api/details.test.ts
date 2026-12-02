import { Query } from "react-native-appwrite";
import { CONFIG } from "@/constants/config";
import { tablesDB } from "@/lib/appwrite";
import { getDetailsData } from "@/services/api/details";
import { MOCK_BIRD_ROW, MOCK_SIGHTING_ROW } from "@/test/mocks";

const mockGetRow = jest.mocked(tablesDB.getRow);

describe("getDetailsData", () => {
	test("requests bird details and receives expected data", async () => {
		mockGetRow.mockResolvedValueOnce(MOCK_BIRD_ROW);

		const result = await getDetailsData({
			table: "birds",
			rowId: MOCK_BIRD_ROW.$id,
		});

		expect(mockGetRow).toHaveBeenCalledTimes(1);
		expect(mockGetRow).toHaveBeenCalledWith({
			databaseId: CONFIG.DATABASE_ID,
			tableId: CONFIG.BIRDS_TABLE_ID,
			rowId: MOCK_BIRD_ROW.$id,
			queries: [Query.select(["*"])],
		});
		expect(result).toEqual(MOCK_BIRD_ROW);
	});

	test("requests sighting details and receives expected data", async () => {
		mockGetRow.mockResolvedValueOnce(MOCK_SIGHTING_ROW);

		const result = await getDetailsData({
			table: "sightings",
			rowId: MOCK_SIGHTING_ROW.$id,
		});

		expect(mockGetRow).toHaveBeenCalledTimes(1);
		expect(mockGetRow).toHaveBeenCalledWith({
			databaseId: CONFIG.DATABASE_ID,
			tableId: CONFIG.SIGHTINGS_TABLE_ID,
			rowId: MOCK_SIGHTING_ROW.$id,
			queries: [Query.select(["*", "bird.*"])],
		});
		expect(result).toEqual(MOCK_SIGHTING_ROW);
	});
});
