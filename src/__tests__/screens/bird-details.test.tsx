import BirdDetailsScreen from "@/app/(app)/(tabs)/birds/[id]";
import { getDetailsData } from "@/services/api/details";
import { BIRD_GREEN_HERON } from "@/test/fixtures";
import { renderWithClient } from "@/test/query-client";

// Mock expo router
jest.mock("expo-router", () => ({
	Stack: {
		Screen: jest.fn(() => null),
	},
	useLocalSearchParams: jest.fn().mockReturnValue({ id: "1" }),
}));
jest.mock("@/services/api/details");

describe("BirdDetailsScreen", () => {
	test("displays the expected screen heading", async () => {
		jest.mocked(getDetailsData).mockResolvedValue(BIRD_GREEN_HERON);

		const { findByText } = await renderWithClient(<BirdDetailsScreen />);

		expect(await findByText(/bird details: green heron/i)).toBeOnTheScreen();
	});
});
