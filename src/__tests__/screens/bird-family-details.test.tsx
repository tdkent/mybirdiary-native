import { screen, userEvent } from "@testing-library/react-native";
import { renderRouter } from "expo-router/build/testing-library/index.js";
import BirdFamiliesScreen from "@/app/(app)/(tabs)/birds/families";
import BirdFamilyDetailsScreen from "@/app/(app)/(tabs)/birds/families/[id]";
import { MESSAGES } from "@/constants/messages";
import { getDetailsData } from "@/services/api/details";
import { getListData } from "@/services/api/list";
import { BIRD_FAMILY_ARDEIDAE } from "@/test/fixtures";
import { MOCK_APPWRITE_LIST_BIRD_FAMILIES } from "@/test/mocks";
import { createQueryWrapper, createTestQueryClient } from "@/test/query-client";

jest.mock("@/services/api/details");
jest.mock("@/services/api/list");

const mockGetDetailsData = jest.mocked(getDetailsData);
const mockGetListData = jest.mocked(getListData);

const renderBirdFamilyDetails = () =>
	renderRouter(
		{
			"birds/families/[id]": BirdFamilyDetailsScreen,
			"birds/families/index": BirdFamiliesScreen,
		},
		{
			initialUrl: `/birds/families/${BIRD_FAMILY_ARDEIDAE.$id}`,
			wrapper: createQueryWrapper(createTestQueryClient()),
		},
	);

const renderBirdFamilyDetailsInvalidParam = () =>
	renderRouter(
		{
			"birds/families/[id]": BirdFamilyDetailsScreen,
		},
		{
			initialUrl: `/birds/families/abc`,
			wrapper: createQueryWrapper(createTestQueryClient()),
		},
	);

describe("BirdFamilyDetailsScreen", () => {
	test("displays the expected screen heading", async () => {
		mockGetDetailsData.mockResolvedValue(BIRD_FAMILY_ARDEIDAE);

		await renderBirdFamilyDetails();

		expect(
			await screen.findByText(
				MESSAGES.common.detailsHeading(
					MESSAGES.birdFamilies.titles.details,
					BIRD_FAMILY_ARDEIDAE.commonName,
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

	test("pressing families link navigates to the families list page", async () => {
		mockGetDetailsData.mockResolvedValue(BIRD_FAMILY_ARDEIDAE);
		mockGetListData.mockResolvedValue(MOCK_APPWRITE_LIST_BIRD_FAMILIES);

		await renderBirdFamilyDetails();

		const familiesLink = await screen.findByRole("link", {
			name: MESSAGES.birdFamilies.links.viewAll,
		});

		const user = userEvent.setup();
		await user.press(familiesLink);

		expect(screen).toHavePathname(`/birds/families`);
		expect(
			screen.getByText(MESSAGES.birdFamilies.titles.index),
		).toBeOnTheScreen();
	});
});
