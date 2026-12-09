import Details from "@/components/details/details";
import { MESSAGES } from "@/constants/messages";
import { getDetailsData } from "@/services/api/details";
import {
	BIRD_FAMILY_ARDEIDAE,
	BIRD_GREEN_HERON,
	BIRD_ORDER_ACCIPITRIFORMES,
	SIGHTING_GREEN_HERON,
	USER_ID,
} from "@/test/fixtures";
import { renderWithClient } from "@/test/query-client";

jest.mock("@/services/api/details");

const mockGetDetailsData = jest.mocked(getDetailsData);

describe("Details", () => {
	describe("query states", () => {
		test("renders a loading component", async () => {
			mockGetDetailsData.mockReturnValue(new Promise(() => {}));

			const { getByText } = await renderWithClient(
				<Details table="birds" rowId={BIRD_GREEN_HERON.$id} />,
			);

			expect(getByText(MESSAGES.common.loading)).toBeOnTheScreen();
		});

		test("displays error message if an error occurs", async () => {
			mockGetDetailsData.mockRejectedValue(
				new Error(MESSAGES.common.errors.appwriteUnexpected),
			);

			const { findByText } = await renderWithClient(
				<Details table="birds" rowId={BIRD_GREEN_HERON.$id} />,
			);

			expect(
				await findByText(MESSAGES.common.errors.appwriteUnexpected),
			).toBeOnTheScreen();
		});
	});

	describe("birds", () => {
		test("displays description list component if valid data is returned", async () => {
			mockGetDetailsData.mockResolvedValue(BIRD_GREEN_HERON);

			const { findByTestId } = await renderWithClient(
				<Details table="birds" rowId={BIRD_GREEN_HERON.$id} />,
			);

			expect(await findByTestId(/description-list/i)).toBeOnTheScreen();
			expect(mockGetDetailsData).toHaveBeenCalledWith({
				table: "birds",
				rowId: BIRD_GREEN_HERON.$id,
			});
		});

		test("uses the correct cache keys", async () => {
			mockGetDetailsData.mockResolvedValue(BIRD_GREEN_HERON);

			const { findByTestId, queryClient } = await renderWithClient(
				<Details table="birds" rowId={BIRD_GREEN_HERON.$id} />,
			);
			await findByTestId(/description-list/i);

			expect(
				queryClient.getQueryData(["birds", "detail", BIRD_GREEN_HERON.$id]),
			).toEqual(BIRD_GREEN_HERON);
		});
	});

	describe("bird families", () => {
		test("displays description list component if valid data is returned", async () => {
			mockGetDetailsData.mockResolvedValue(BIRD_FAMILY_ARDEIDAE);

			const { findByTestId } = await renderWithClient(
				<Details table="birdFamilies" rowId={BIRD_FAMILY_ARDEIDAE.$id} />,
			);

			expect(await findByTestId(/description-list/i)).toBeOnTheScreen();
			expect(mockGetDetailsData).toHaveBeenCalledWith({
				table: "birdFamilies",
				rowId: BIRD_FAMILY_ARDEIDAE.$id,
			});
		});

		test("uses the correct cache keys", async () => {
			mockGetDetailsData.mockResolvedValue(BIRD_FAMILY_ARDEIDAE);

			const { findByTestId, queryClient } = await renderWithClient(
				<Details table="birdFamilies" rowId={BIRD_FAMILY_ARDEIDAE.$id} />,
			);
			await findByTestId(/description-list/i);

			expect(
				queryClient.getQueryData([
					"birdFamilies",
					"detail",
					BIRD_FAMILY_ARDEIDAE.$id,
				]),
			).toEqual(BIRD_FAMILY_ARDEIDAE);
		});
	});

	describe("bird orders", () => {
		test("displays description list component if valid data is returned", async () => {
			mockGetDetailsData.mockResolvedValue(BIRD_ORDER_ACCIPITRIFORMES);

			const { findByTestId } = await renderWithClient(
				<Details table="birdOrders" rowId={BIRD_ORDER_ACCIPITRIFORMES.$id} />,
			);

			expect(await findByTestId(/description-list/i)).toBeOnTheScreen();
			expect(mockGetDetailsData).toHaveBeenCalledWith({
				table: "birdOrders",
				rowId: BIRD_ORDER_ACCIPITRIFORMES.$id,
			});
		});

		test("uses the correct cache keys", async () => {
			mockGetDetailsData.mockResolvedValue(BIRD_ORDER_ACCIPITRIFORMES);

			const { findByTestId, queryClient } = await renderWithClient(
				<Details table="birdOrders" rowId={BIRD_ORDER_ACCIPITRIFORMES.$id} />,
			);
			await findByTestId(/description-list/i);

			expect(
				queryClient.getQueryData([
					"birdOrders",
					"detail",
					BIRD_ORDER_ACCIPITRIFORMES.$id,
				]),
			).toEqual(BIRD_ORDER_ACCIPITRIFORMES);
		});
	});

	describe("sightings", () => {
		test("displays description list component if valid data is returned", async () => {
			mockGetDetailsData.mockResolvedValue(SIGHTING_GREEN_HERON);

			const { findByTestId } = await renderWithClient(
				<Details
					table="sightings"
					userId={USER_ID}
					rowId={SIGHTING_GREEN_HERON.$id}
				/>,
			);

			expect(await findByTestId(/description-list/i)).toBeOnTheScreen();
		});

		test("uses the correct cache keys", async () => {
			mockGetDetailsData.mockResolvedValue(SIGHTING_GREEN_HERON);

			const { findByTestId, queryClient } = await renderWithClient(
				<Details
					table="sightings"
					userId={USER_ID}
					rowId={SIGHTING_GREEN_HERON.$id}
				/>,
			);
			await findByTestId(/description-list/i);

			expect(
				queryClient.getQueryData([
					"sightings",
					USER_ID,
					"detail",
					SIGHTING_GREEN_HERON.$id,
				]),
			).toEqual(SIGHTING_GREEN_HERON);
		});
	});
});
