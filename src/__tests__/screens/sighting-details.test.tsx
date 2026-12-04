import SightingDetailsScreen from "@/app/(app)/(tabs)/sightings/[id]";
import { getDetailsData } from "@/services/api/details";
import { SIGHTING_GREEN_HERON } from "@/test/fixtures";
import { renderWithClient } from "@/test/query-client";

// Mock expo router
jest.mock("expo-router", () => ({
	Stack: {
		Screen: jest.fn(() => null),
	},
	useLocalSearchParams: jest.fn().mockReturnValue({ id: "1" }),
}));

// Mock useAuth, return user object
jest.mock("@/hooks/use-auth", () => ({
	useAuth: jest.fn().mockReturnValue({ user: { $id: "1" } }),
}));
jest.mock("@/services/api/details");

describe("SightingDetailsScreen", () => {
	test("displays the expected screen heading", async () => {
		jest.mocked(getDetailsData).mockResolvedValue(SIGHTING_GREEN_HERON);

		const { findByText } = await renderWithClient(<SightingDetailsScreen />);

		expect(
			await findByText(
				`Sighting Details: ${SIGHTING_GREEN_HERON.bird?.commonName}`,
			),
		).toBeOnTheScreen();
	});
});
