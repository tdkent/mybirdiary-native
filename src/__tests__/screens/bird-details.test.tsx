import { screen, userEvent } from "@testing-library/react-native";
import { renderRouter } from "expo-router/build/testing-library/index.js";
import BirdsScreen from "@/app/(app)/(tabs)/birds";
import BirdDetailsScreen from "@/app/(app)/(tabs)/birds/[id]";
import BirdFamilyDetailsScreen from "@/app/(app)/(tabs)/birds/families/[id]";
import BirdOrderDetailsScreen from "@/app/(app)/(tabs)/birds/orders/[id]";
import { MESSAGES } from "@/constants/messages";
import { getDetailsData } from "@/services/api/details";
import { getListData } from "@/services/api/list";
import {
	BIRD_FAMILY_ARDEIDAE,
	BIRD_GREEN_HERON,
	BIRD_ORDER_PELECANIFORMES,
} from "@/test/fixtures";
import { MOCK_APPWRITE_LIST_BIRDS } from "@/test/mocks";
import { createQueryWrapper, createTestQueryClient } from "@/test/query-client";

jest.mock("@/services/api/details");
jest.mock("@/services/api/list");

const mockGetDetailsData = jest.mocked(getDetailsData);
const mockGetListData = jest.mocked(getListData);

const renderBirdDetailsAndBirdList = () =>
	renderRouter(
		{
			"birds/[id]": BirdDetailsScreen,
			"birds/index": BirdsScreen,
		},
		{
			initialUrl: `/birds/${BIRD_GREEN_HERON.$id}`,
			wrapper: createQueryWrapper(createTestQueryClient()),
		},
	);

const renderBirdDetailsInvalidParam = () =>
	renderRouter(
		{
			"birds/[id]": BirdDetailsScreen,
		},
		{
			initialUrl: `/birds/abc`,
			wrapper: createQueryWrapper(createTestQueryClient()),
		},
	);

const renderBirdDetailAndFamilyDetails = () =>
	renderRouter(
		{
			"birds/[id]": BirdDetailsScreen,
			"birds/families/[id]": BirdFamilyDetailsScreen,
		},
		{
			initialUrl: `/birds/${BIRD_GREEN_HERON.$id}`,
			wrapper: createQueryWrapper(createTestQueryClient()),
		},
	);

const renderBirdDetailAndOrderDetails = () =>
	renderRouter(
		{
			"birds/[id]": BirdDetailsScreen,
			"birds/orders/[id]": BirdOrderDetailsScreen,
		},
		{
			initialUrl: `/birds/${BIRD_GREEN_HERON.$id}`,
			wrapper: createQueryWrapper(createTestQueryClient()),
		},
	);

describe("BirdDetailsScreen", () => {
	test("displays the expected screen heading", async () => {
		mockGetDetailsData.mockResolvedValue(BIRD_GREEN_HERON);

		await renderBirdDetailAndFamilyDetails();

		expect(
			await screen.findByText(
				MESSAGES.common.detailsHeading(
					MESSAGES.birds.titles.details,
					BIRD_GREEN_HERON.commonName,
				),
			),
		).toBeOnTheScreen();
	});

	test("displays not found error if id is invalid", async () => {
		await renderBirdDetailsInvalidParam();

		expect(
			await screen.findByText(MESSAGES.common.errors.rowNotFound),
		).toBeOnTheScreen();
	});

	test("pressing birds link navigates to the birds list page", async () => {
		mockGetDetailsData.mockResolvedValue(BIRD_GREEN_HERON);
		mockGetListData.mockResolvedValue(MOCK_APPWRITE_LIST_BIRDS);

		await renderBirdDetailsAndBirdList();

		const birdsLink = await screen.findByRole("link", {
			name: MESSAGES.birds.links.viewAll,
		});

		const user = userEvent.setup();
		await user.press(birdsLink);

		expect(screen).toHavePathname(`/birds`);
		expect(screen.getByText(MESSAGES.birds.titles.index)).toBeOnTheScreen();
	});

	test("pressing family link navigates to correct bird family screen", async () => {
		mockGetDetailsData.mockResolvedValue(BIRD_GREEN_HERON);

		await renderBirdDetailAndFamilyDetails();

		mockGetDetailsData.mockResolvedValue(BIRD_FAMILY_ARDEIDAE);

		const familyLink = await screen.findByRole("link", {
			name: BIRD_GREEN_HERON.birdFamily.commonName,
		});

		const user = userEvent.setup();
		await user.press(familyLink);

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

	test("pressing order link navigates to correct bird order screen", async () => {
		mockGetDetailsData.mockResolvedValue(BIRD_GREEN_HERON);

		await renderBirdDetailAndOrderDetails();

		mockGetDetailsData.mockResolvedValue(BIRD_ORDER_PELECANIFORMES);

		const familyLink = await screen.findByRole("link", {
			name: BIRD_GREEN_HERON.birdFamily.birdOrder.commonName,
		});

		const user = userEvent.setup();
		await user.press(familyLink);

		expect(screen).toHavePathname(
			`/birds/orders/${BIRD_ORDER_PELECANIFORMES.$id}`,
		);
		expect(
			screen.getByText(
				MESSAGES.common.detailsHeading(
					MESSAGES.birdOrders.titles.details,
					BIRD_ORDER_PELECANIFORMES.commonName,
				),
			),
		).toBeOnTheScreen();
	});
});
