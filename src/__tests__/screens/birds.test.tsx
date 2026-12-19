import { screen, userEvent, waitFor } from "@testing-library/react-native";
import { renderRouter } from "expo-router/build/testing-library/index.js";
import BirdsScreen from "@/app/(app)/(tabs)/birds";
import BirdDetailsScreen from "@/app/(app)/(tabs)/birds/[id]";
import { MESSAGES } from "@/constants/messages";
import { TABLES } from "@/constants/tables";
import { getDetailsData } from "@/services/api/details";
import { getListData } from "@/services/api/list";
import { BIRD_GREAT_BLUE_HERON, BIRD_GREEN_HERON } from "@/test/fixtures";
import { flushFlashList } from "@/test/flash-list";
import {
	MOCK_EMPTY_LIST_PAGE,
	MOCK_LIST_PAGE_BIRDS,
	MOCK_LIST_PAGE_ONE_BIRD,
} from "@/test/mocks";
import {
	createQueryWrapper,
	createTestQueryClient,
	renderWithClient,
} from "@/test/query-client";

// Render the real sort menu with queryable stand-ins for Stack.Toolbar.
jest.unmock("@/components/list/toolbar");
jest.mock("expo-router", () => {
	const actual = jest.requireActual("expo-router");
	return {
		...actual,
		Stack: {
			...actual.Stack,
			Toolbar: jest.requireActual("@/test/stack-toolbar").MockStackToolbar,
		},
	};
});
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

	test("choosing a sort option refetches the list in that order", async () => {
		const [defaultSort, nextSort] = TABLES.birds.sortColumns;
		mockGetListData.mockImplementation(async ({ sort }) =>
			sort.id === nextSort.id ? MOCK_LIST_PAGE_ONE_BIRD : MOCK_LIST_PAGE_BIRDS,
		);

		const { findByText, getByRole, getByText, queryByText } =
			await renderWithClient(<BirdsScreen />);

		// First load uses the table's default sort
		expect(await findByText(BIRD_GREEN_HERON.commonName)).toBeOnTheScreen();
		await flushFlashList();
		expect(mockGetListData).toHaveBeenCalledWith({
			table: "birds",
			pageParam: null,
			sort: defaultSort,
		});
		expect(getByRole("radio", { name: defaultSort.label })).toBeChecked();

		await userEvent.setup().press(getByRole("radio", { name: nextSort.label }));

		// The list shows the page fetched for the new sort
		await waitFor(() => {
			expect(getByText(BIRD_GREAT_BLUE_HERON.commonName)).toBeOnTheScreen();
			expect(queryByText(BIRD_GREEN_HERON.commonName)).not.toBeOnTheScreen();
		});
		await flushFlashList();
		expect(mockGetListData).toHaveBeenLastCalledWith({
			table: "birds",
			pageParam: null,
			sort: nextSort,
		});
		expect(getByRole("radio", { name: nextSort.label })).toBeChecked();
		expect(getByRole("radio", { name: defaultSort.label })).not.toBeChecked();
	});
});
