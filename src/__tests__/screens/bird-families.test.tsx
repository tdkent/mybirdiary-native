import { screen, userEvent } from "@testing-library/react-native";
import { renderRouter } from "expo-router/build/testing-library/index.js";
import BirdFamiliesScreen from "@/app/(app)/(tabs)/birds/families";
import BirdFamilyDetailsScreen from "@/app/(app)/(tabs)/birds/families/[id]";
import { MESSAGES } from "@/constants/messages";
import { getDetailsData } from "@/services/api/details";
import { getListData } from "@/services/api/list";
import { BIRD_FAMILY_ARDEIDAE } from "@/test/fixtures";
import {
	MOCK_EMPTY_LIST_PAGE,
	MOCK_LIST_PAGE_BIRD_FAMILIES,
} from "@/test/mocks";
import {
	createQueryWrapper,
	createTestQueryClient,
	renderWithClient,
} from "@/test/query-client";

jest.mock("@/services/api/details");
jest.mock("@/services/api/list");

const mockGetListData = jest.mocked(getListData);

describe("BirdFamiliesScreen", () => {
	test("displays the expected screen heading", async () => {
		mockGetListData.mockResolvedValue(MOCK_EMPTY_LIST_PAGE);

		const { getByText, findByText } = await renderWithClient(
			<BirdFamiliesScreen />,
		);

		// Wait for data to finish loading
		expect(await findByText(MESSAGES.common.empty.list)).toBeOnTheScreen();
		expect(getByText(MESSAGES.birdFamilies.titles.index)).toBeOnTheScreen();
	});

	test("pressing an item navigates to correct bird family details screen", async () => {
		mockGetListData.mockResolvedValue(MOCK_LIST_PAGE_BIRD_FAMILIES);
		jest.mocked(getDetailsData).mockResolvedValue(BIRD_FAMILY_ARDEIDAE);

		await renderRouter(
			{
				index: BirdFamiliesScreen,
				"birds/families/[id]": BirdFamilyDetailsScreen,
			},
			{ wrapper: createQueryWrapper(createTestQueryClient()) },
		);

		const listItem = await screen.findByText(BIRD_FAMILY_ARDEIDAE.commonName);
		const user = userEvent.setup();
		await user.press(listItem);

		expect(screen).toHavePathname(
			`/birds/families/${BIRD_FAMILY_ARDEIDAE.$id}`,
		);
		expect(
			screen.getByText(
				MESSAGES.common.detailsHeading(
					MESSAGES.birdFamilies.titles.details,
					BIRD_FAMILY_ARDEIDAE.commonName,
				),
			),
		).toBeOnTheScreen();
	});
});
