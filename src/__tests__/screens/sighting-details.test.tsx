import { screen, userEvent } from "@testing-library/react-native";
import { renderRouter } from "expo-router/build/testing-library/index.js";
import SightingsScreen from "@/app/(app)/(tabs)/sightings";
import SightingDetailsScreen from "@/app/(app)/(tabs)/sightings/[id]";
import { MESSAGES } from "@/constants/messages";
import { getDetailsData } from "@/services/api/details";
import { getListData } from "@/services/api/list";
import { BIRD_GREEN_HERON, SIGHTING_GREEN_HERON } from "@/test/fixtures";
import { MOCK_APPWRITE_LIST_SIGHTINGS } from "@/test/mocks";
import { createQueryWrapper, createTestQueryClient } from "@/test/query-client";

// Mock useAuth, return user object
jest.mock("@/hooks/use-auth", () => ({
	useAuth: jest.fn().mockReturnValue({ user: { $id: "1" } }),
}));

jest.mock("@/services/api/details");
jest.mock("@/services/api/list");

const mockGetDetailsData = jest.mocked(getDetailsData);
const mockGetListData = jest.mocked(getListData);

const renderSightingDetails = () =>
	renderRouter(
		{
			"sightings/[id]": SightingDetailsScreen,
			"sightings/index": SightingsScreen,
		},
		{
			initialUrl: `/sightings/${SIGHTING_GREEN_HERON.$id}`,
			wrapper: createQueryWrapper(createTestQueryClient()),
		},
	);

const renderSightingDetailsInvalidParam = () =>
	renderRouter(
		{
			"sightings/[id]": SightingDetailsScreen,
		},
		{
			initialUrl: `/sightings/abc`,
			wrapper: createQueryWrapper(createTestQueryClient()),
		},
	);

describe("SightingDetailsScreen", () => {
	test("displays the expected screen heading", async () => {
		jest.mocked(getDetailsData).mockResolvedValue(SIGHTING_GREEN_HERON);

		await renderSightingDetails();

		expect(
			await screen.findByText(
				MESSAGES.common.detailsHeading(
					MESSAGES.sightings.titles.details,
					BIRD_GREEN_HERON.commonName,
				),
			),
		).toBeOnTheScreen();
	});

	test("displays not found error if id is invalid", async () => {
		await renderSightingDetailsInvalidParam();

		expect(
			await screen.findByText(MESSAGES.common.errors.rowNotFound),
		).toBeOnTheScreen();
	});

	test("pressing sightings link navigates to the sightings list page", async () => {
		mockGetDetailsData.mockResolvedValue(SIGHTING_GREEN_HERON);
		mockGetListData.mockResolvedValue(MOCK_APPWRITE_LIST_SIGHTINGS);

		await renderSightingDetails();

		const sightingsLink = await screen.findByRole("link", {
			name: MESSAGES.sightings.links.viewAll,
		});

		const user = userEvent.setup();
		await user.press(sightingsLink);

		expect(screen).toHavePathname(`/sightings`);
		expect(screen.getByText(MESSAGES.sightings.titles.index)).toBeOnTheScreen();
	});
});
