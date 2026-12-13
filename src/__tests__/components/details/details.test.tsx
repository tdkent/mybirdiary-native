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

			const { findByText, getByText } = await renderWithClient(
				<Details table="birds" rowId={BIRD_GREEN_HERON.$id} />,
			);

			// "Common Name" label and bird name should be visible
			expect(
				await findByText(MESSAGES.common.fields.commonName),
			).toBeOnTheScreen();
			expect(getByText(BIRD_GREEN_HERON.commonName));

			expect(mockGetDetailsData).toHaveBeenCalledWith({
				table: "birds",
				rowId: BIRD_GREEN_HERON.$id,
			});
		});

		test("displays bird image with attribution", async () => {
			mockGetDetailsData.mockResolvedValue(BIRD_GREEN_HERON);

			const { findByRole, getByText } = await renderWithClient(
				<Details table="birds" rowId={BIRD_GREEN_HERON.$id} />,
			);

			expect(
				await findByRole("image", {
					name: BIRD_GREEN_HERON.commonName,
				}),
			).toBeOnTheScreen();

			// Check for partial attribution text
			expect(getByText(/via wikimedia commons/i)).toBeOnTheScreen();
		});

		test("uses the correct cache keys", async () => {
			mockGetDetailsData.mockResolvedValue(BIRD_GREEN_HERON);

			const { findByText, queryClient } = await renderWithClient(
				<Details table="birds" rowId={BIRD_GREEN_HERON.$id} />,
			);

			// Wait for description list to render
			expect(
				await findByText(MESSAGES.common.fields.commonName),
			).toBeOnTheScreen();

			expect(
				queryClient.getQueryData(["birds", "detail", BIRD_GREEN_HERON.$id]),
			).toEqual(BIRD_GREEN_HERON);
		});
	});

	describe("bird families", () => {
		test("displays description list component if valid data is returned", async () => {
			mockGetDetailsData.mockResolvedValue(BIRD_FAMILY_ARDEIDAE);

			const { findByText, getByText } = await renderWithClient(
				<Details table="birdFamilies" rowId={BIRD_FAMILY_ARDEIDAE.$id} />,
			);

			// "Common Name" label and family name should be visible
			expect(
				await findByText(MESSAGES.common.fields.commonName),
			).toBeOnTheScreen();
			expect(getByText(BIRD_FAMILY_ARDEIDAE.commonName));

			expect(mockGetDetailsData).toHaveBeenCalledWith({
				table: "birdFamilies",
				rowId: BIRD_FAMILY_ARDEIDAE.$id,
			});
		});

		test("uses the correct cache keys", async () => {
			mockGetDetailsData.mockResolvedValue(BIRD_FAMILY_ARDEIDAE);

			const { findByText, queryClient } = await renderWithClient(
				<Details table="birdFamilies" rowId={BIRD_FAMILY_ARDEIDAE.$id} />,
			);

			// Wait for description list to render
			expect(
				await findByText(MESSAGES.common.fields.commonName),
			).toBeOnTheScreen();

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

			const { findByText, getByText } = await renderWithClient(
				<Details table="birdOrders" rowId={BIRD_ORDER_ACCIPITRIFORMES.$id} />,
			);

			// "Common Name" label and order name should be visible
			expect(
				await findByText(MESSAGES.common.fields.commonName),
			).toBeOnTheScreen();
			expect(getByText(BIRD_ORDER_ACCIPITRIFORMES.commonName));

			expect(mockGetDetailsData).toHaveBeenCalledWith({
				table: "birdOrders",
				rowId: BIRD_ORDER_ACCIPITRIFORMES.$id,
			});
		});

		test("uses the correct cache keys", async () => {
			mockGetDetailsData.mockResolvedValue(BIRD_ORDER_ACCIPITRIFORMES);

			const { findByText, queryClient } = await renderWithClient(
				<Details table="birdOrders" rowId={BIRD_ORDER_ACCIPITRIFORMES.$id} />,
			);

			// Wait for description list to render
			expect(
				await findByText(MESSAGES.common.fields.commonName),
			).toBeOnTheScreen();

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

			const { findByText, getByText } = await renderWithClient(
				<Details
					table="sightings"
					userId={USER_ID}
					rowId={SIGHTING_GREEN_HERON.$id}
				/>,
			);

			// "Common Name" label and order name should be visible
			expect(
				await findByText(MESSAGES.common.fields.species),
			).toBeOnTheScreen();
			expect(getByText(BIRD_GREEN_HERON.commonName));
		});

		test("uses the correct cache keys", async () => {
			mockGetDetailsData.mockResolvedValue(SIGHTING_GREEN_HERON);

			const { findByText, queryClient } = await renderWithClient(
				<Details
					table="sightings"
					userId={USER_ID}
					rowId={SIGHTING_GREEN_HERON.$id}
				/>,
			);

			// Wait for description list to render
			expect(
				await findByText(MESSAGES.common.fields.species),
			).toBeOnTheScreen();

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
