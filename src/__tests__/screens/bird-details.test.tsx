import { screen, userEvent } from "@testing-library/react-native";
import { renderRouter } from "expo-router/build/testing-library/index.js";
import BirdDetailsScreen from "@/app/(app)/(tabs)/birds/[id]";
import BirdFamilyDetailsScreen from "@/app/(app)/(tabs)/birds/families/[id]";
import { getDetailsData } from "@/services/api/details";
import { BIRD_FAMILY_ARDEIDAE, BIRD_GREEN_HERON } from "@/test/fixtures";
import { createQueryWrapper, createTestQueryClient } from "@/test/query-client";

jest.mock("@/services/api/details");

const mockGetDetailsData = jest.mocked(getDetailsData);

const renderBirdDetails = () =>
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

describe("BirdDetailsScreen", () => {
	test("displays the expected screen heading", async () => {
		mockGetDetailsData.mockResolvedValue(BIRD_GREEN_HERON);

		await renderBirdDetails();

		expect(
			await screen.findByText(/bird details: green heron/i),
		).toBeOnTheScreen();
	});

	test("pressing family link navigates to correct bird family screen", async () => {
		mockGetDetailsData.mockResolvedValue(BIRD_GREEN_HERON);

		await renderBirdDetails();

		mockGetDetailsData.mockResolvedValue(BIRD_FAMILY_ARDEIDAE);

		const familyLink = await screen.findByRole("link", {
			name: BIRD_GREEN_HERON.birdFamily.commonName,
		});

		const user = userEvent.setup();
		await user.press(familyLink);

		expect(screen).toHavePathname(
			`/birds/families/${BIRD_FAMILY_ARDEIDAE.$id}`,
		);
	});
});
