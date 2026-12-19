import { screen, userEvent } from "@testing-library/react-native";
import { renderRouter } from "expo-router/build/testing-library/index.js";
import BirdOrdersScreen from "@/app/(app)/(tabs)/birds/orders";
import BirdOrderDetailsScreen from "@/app/(app)/(tabs)/birds/orders/[id]";
import { MESSAGES } from "@/constants/messages";
import { getDetailsData } from "@/services/api/details";
import { getListData } from "@/services/api/list";
import { BIRD_ORDER_ACCIPITRIFORMES } from "@/test/fixtures";
import { MOCK_EMPTY_LIST_PAGE, MOCK_LIST_PAGE_BIRD_ORDERS } from "@/test/mocks";
import {
	createQueryWrapper,
	createTestQueryClient,
	renderWithClient,
} from "@/test/query-client";

jest.mock("@/services/api/details");
jest.mock("@/services/api/list");

const mockGetListData = jest.mocked(getListData);

describe("BirdOrdersScreen", () => {
	test("displays the expected screen heading", async () => {
		mockGetListData.mockResolvedValue(MOCK_EMPTY_LIST_PAGE);

		const { getByText, findByText } = await renderWithClient(
			<BirdOrdersScreen />,
		);

		// Wait for data to finish loading
		expect(await findByText(MESSAGES.common.empty.list)).toBeOnTheScreen();
		expect(getByText(MESSAGES.birdOrders.titles.index)).toBeOnTheScreen();
	});

	test("pressing an item navigates to correct bird order details screen", async () => {
		mockGetListData.mockResolvedValue(MOCK_LIST_PAGE_BIRD_ORDERS);
		jest.mocked(getDetailsData).mockResolvedValue(BIRD_ORDER_ACCIPITRIFORMES);

		await renderRouter(
			{
				index: BirdOrdersScreen,
				"birds/orders/[id]": BirdOrderDetailsScreen,
			},
			{ wrapper: createQueryWrapper(createTestQueryClient()) },
		);

		const listItem = await screen.findByText(
			BIRD_ORDER_ACCIPITRIFORMES.commonName,
		);
		const user = userEvent.setup();
		await user.press(listItem);

		expect(screen).toHavePathname(
			`/birds/orders/${BIRD_ORDER_ACCIPITRIFORMES.$id}`,
		);
		expect(
			screen.getByText(
				MESSAGES.common.detailsHeading(
					MESSAGES.birdOrders.titles.details,
					BIRD_ORDER_ACCIPITRIFORMES.commonName,
				),
			),
		).toBeOnTheScreen();
	});
});
