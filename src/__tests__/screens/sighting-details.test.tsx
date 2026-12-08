import { screen, userEvent } from "@testing-library/react-native";
import { renderRouter } from "expo-router/build/testing-library/index.js";
import SightingsScreen from "@/app/(app)/(tabs)/sightings";
import SightingDetailsScreen from "@/app/(app)/(tabs)/sightings/[id]";
import { getDetailsData } from "@/services/api/details";
import { getListData } from "@/services/api/list";
import { SIGHTING_GREEN_HERON } from "@/test/fixtures";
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

describe("SightingDetailsScreen", () => {
	test("displays the expected screen heading", async () => {
		jest.mocked(getDetailsData).mockResolvedValue(SIGHTING_GREEN_HERON);

		await renderSightingDetails();

		expect(
			await screen.findByText(
				`Sighting Details: ${SIGHTING_GREEN_HERON.bird?.commonName}`,
			),
		).toBeOnTheScreen();
	});

	test("pressing sightings link navigates to the sightings list page", async () => {
		mockGetDetailsData.mockResolvedValue(SIGHTING_GREEN_HERON);
		mockGetListData.mockResolvedValue(MOCK_APPWRITE_LIST_SIGHTINGS);

		await renderSightingDetails();

		const sightingsLink = await screen.findByRole("link", {
			name: "View all sightings",
		});

		const user = userEvent.setup();
		await user.press(sightingsLink);

		expect(screen).toHavePathname(`/sightings`);
		expect(screen.getByText(/my sightings/i)).toBeOnTheScreen();
	});
});
