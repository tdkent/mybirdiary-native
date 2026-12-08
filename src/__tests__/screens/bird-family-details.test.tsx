import BirdFamilyDetailsScreen from "@/app/(app)/(tabs)/birds/families/[id]";
import { getDetailsData } from "@/services/api/details";
import { BIRD_FAMILY_ARDEIDAE } from "@/test/fixtures";
import { renderWithClient } from "@/test/query-client";

// Mock expo router
jest.mock("expo-router", () => ({
	Stack: {
		Screen: jest.fn(() => null),
	},
	useLocalSearchParams: jest.fn().mockReturnValue({ id: "1" }),
}));
jest.mock("@/services/api/details");

describe("BirdFamilyDetailsScreen", () => {
	test("displays the expected screen heading", async () => {
		jest.mocked(getDetailsData).mockResolvedValue(BIRD_FAMILY_ARDEIDAE);

		const { findByText } = await renderWithClient(<BirdFamilyDetailsScreen />);

		expect(await findByText(/bird family details/i)).toBeOnTheScreen();
	});
});
