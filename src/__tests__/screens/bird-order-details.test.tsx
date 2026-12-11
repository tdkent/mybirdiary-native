import { screen, userEvent } from "@testing-library/react-native";
import { renderRouter } from "expo-router/build/testing-library/index.js";
import BirdOrdersScreen from "@/app/(app)/(tabs)/birds/orders";
import BirdOrderDetailsScreen from "@/app/(app)/(tabs)/birds/orders/[id]";
import { MESSAGES } from "@/constants/messages";
import { getDetailsData } from "@/services/api/details";
import { getListData } from "@/services/api/list";
import { BIRD_ORDER_ACCIPITRIFORMES } from "@/test/fixtures";
import { MOCK_APPWRITE_LIST_BIRD_ORDERS } from "@/test/mocks";
import { createQueryWrapper, createTestQueryClient } from "@/test/query-client";

jest.mock("@/services/api/details");
jest.mock("@/services/api/list");

const mockGetDetailsData = jest.mocked(getDetailsData);
const mockGetListData = jest.mocked(getListData);

const renderBirdOrderDetails = () =>
	renderRouter(
		{
			"birds/orders/[id]": BirdOrderDetailsScreen,
			"birds/orders/index": BirdOrdersScreen,
		},
		{
			initialUrl: `/birds/orders/${BIRD_ORDER_ACCIPITRIFORMES.$id}`,
			wrapper: createQueryWrapper(createTestQueryClient()),
		},
	);

const renderBirdFamilyDetailsInvalidParam = () =>
	renderRouter(
		{
			"birds/orders/[id]": BirdOrderDetailsScreen,
		},
		{
			initialUrl: `/birds/orders/abc`,
			wrapper: createQueryWrapper(createTestQueryClient()),
		},
	);

describe("BirdOrderDetailsScreen", () => {
	test("displays the expected screen heading", async () => {
		mockGetDetailsData.mockResolvedValue(BIRD_ORDER_ACCIPITRIFORMES);

		await renderBirdOrderDetails();

		expect(
			await screen.findByText(
				MESSAGES.common.detailsHeading(
					MESSAGES.birdOrders.titles.details,
					BIRD_ORDER_ACCIPITRIFORMES.commonName,
				),
			),
		).toBeOnTheScreen();
	});

	test("displays not found error if id is invalid", async () => {
		await renderBirdFamilyDetailsInvalidParam();

		expect(
			await screen.findByText(MESSAGES.common.errors.rowNotFound),
		).toBeOnTheScreen();
	});

	test("pressing orders link navigates to the orders list page", async () => {
		mockGetDetailsData.mockResolvedValue(BIRD_ORDER_ACCIPITRIFORMES);
		mockGetListData.mockResolvedValue(MOCK_APPWRITE_LIST_BIRD_ORDERS);

		await renderBirdOrderDetails();

		const ordersLink = await screen.findByRole("link", {
			name: MESSAGES.birdOrders.links.viewAll,
		});

		const user = userEvent.setup();
		await user.press(ordersLink);

		expect(screen).toHavePathname(`/birds/orders`);
		expect(
			screen.getByText(MESSAGES.birdOrders.titles.index),
		).toBeOnTheScreen();
	});
});
