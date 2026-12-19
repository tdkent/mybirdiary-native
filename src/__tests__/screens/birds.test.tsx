import { screen, userEvent } from "@testing-library/react-native";
import { renderRouter } from "expo-router/build/testing-library/index.js";
import BirdsScreen from "@/app/(app)/(tabs)/birds";
import BirdDetailsScreen from "@/app/(app)/(tabs)/birds/[id]";
import { MESSAGES } from "@/constants/messages";
import { getDetailsData } from "@/services/api/details";
import { getListData } from "@/services/api/list";
import { BIRD_GREEN_HERON } from "@/test/fixtures";
import { MOCK_EMPTY_LIST_PAGE, MOCK_LIST_PAGE_BIRDS } from "@/test/mocks";
import {
	createQueryWrapper,
	createTestQueryClient,
	renderWithClient,
} from "@/test/query-client";

jest.mock("@/services/api/details");
jest.mock("@/services/api/list");

const mockGetListData = jest.mocked(getListData);

describe("BirdsScreen", () => {
	test("displays the expected screen heading", async () => {
		mockGetListData.mockResolvedValue(MOCK_EMPTY_LIST_PAGE);

		const { getByText, findByText } = await renderWithClient(<BirdsScreen />);

		// Wait for data to finish loading
		expect(await findByText(MESSAGES.common.empty.list)).toBeOnTheScreen();
		expect(getByText(MESSAGES.birds.titles.index)).toBeOnTheScreen();
	});

	test("pressing an item navigates to correct bird details screen", async () => {
		mockGetListData.mockResolvedValue(MOCK_LIST_PAGE_BIRDS);
		jest.mocked(getDetailsData).mockResolvedValue(BIRD_GREEN_HERON);

		await renderRouter(
			{
				index: BirdsScreen,
				"birds/[id]": BirdDetailsScreen,
			},
			{ wrapper: createQueryWrapper(createTestQueryClient()) },
		);

		const listItem = await screen.findByText(BIRD_GREEN_HERON.commonName);
		const user = userEvent.setup();
		await user.press(listItem);

		expect(screen).toHavePathname(`/birds/${BIRD_GREEN_HERON.$id}`);
		expect(
			screen.getByText(
				MESSAGES.common.detailsHeading(
					MESSAGES.birds.titles.details,
					BIRD_GREEN_HERON.commonName,
				),
			),
		).toBeOnTheScreen();
	});
});
