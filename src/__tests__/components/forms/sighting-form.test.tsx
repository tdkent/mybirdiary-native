import { fireEvent, screen } from "@testing-library/react-native";
import { DateTime } from "luxon";
import { View } from "react-native";
import SightingForm from "@/components/forms/sighting-form";
import List from "@/components/list/list";
import { MESSAGES } from "@/constants/messages";
import { UI } from "@/constants/ui";
import { getListData } from "@/services/api/list";
import { createSighting } from "@/services/api/mutate";
import {
	BIRD_GREEN_HERON,
	BLUE_JAY_INVALID,
	BLUE_JAY_VALID,
	SIGHTING_GREEN_HERON,
	USER_ID,
} from "@/test/fixtures";
import { MOCK_EMPTY_LIST_PAGE, MOCK_LIST_PAGE_SIGHTINGS } from "@/test/mocks";
import { createTestQueryClient, renderWithClient } from "@/test/query-client";

const mockPush = jest.fn();

jest.mock("expo-router", () => ({
	...jest.requireActual("expo-router"),
	useRouter: () => ({ push: mockPush }),
}));
jest.mock("@/services/api/list");
jest.mock("@/services/api/mutate");

const mockCreateSighting = jest.mocked(createSighting);
const mockGetListData = jest.mocked(getListData);

beforeEach(() => {
	mockCreateSighting.mockResolvedValue(undefined);
});

/** Fill the form with valid values and submit it. */
async function submitValidForm() {
	await fireEvent.changeText(
		screen.getByLabelText(MESSAGES.common.fields.commonName),
		BIRD_GREEN_HERON.commonName,
	);
	await fireEvent.changeText(
		screen.getByLabelText(MESSAGES.common.fields.notes),
		SIGHTING_GREEN_HERON.notes as string,
	);
	await fireEvent.press(
		screen.getByRole("button", { name: MESSAGES.common.actions.submit }),
	);
}

/** Use native date picker. */
async function pickDate(date: Date) {
	await fireEvent(screen.getByTestId("sighting-date"), "dateChange", {
		nativeEvent: { date: date.toISOString() },
	});
}

describe("SightingForm", () => {
	test("renders form inputs and submit button", async () => {
		const { getByLabelText, getByRole, getByTestId } = await renderWithClient(
			<SightingForm userId={USER_ID} />,
		);

		expect(getByLabelText(MESSAGES.common.fields.commonName)).toBeOnTheScreen();

		// Note: test id is the only way to query the date picker component
		expect(getByTestId(/sighting-date/i)).toBeOnTheScreen();

		expect(getByLabelText(MESSAGES.common.fields.notes)).toBeOnTheScreen();
		expect(
			getByRole("button", { name: MESSAGES.common.actions.submit }),
		).toBeOnTheScreen();
	});

	describe("Bird input", () => {
		test("rejects empty bird input and displays correct error message", async () => {
			const { findByText, getByRole } = await renderWithClient(
				<SightingForm userId={USER_ID} />,
			);

			await fireEvent.press(
				getByRole("button", { name: MESSAGES.common.actions.submit }),
			);

			expect(
				await findByText(MESSAGES.sightings.errors.invalidBird),
			).toBeOnTheScreen();

			expect(mockCreateSighting).not.toHaveBeenCalled();
		});

		test("rejects bird input with invalid string and displays correct error message", async () => {
			const { findByText, getByRole } = await renderWithClient(
				<SightingForm userId={USER_ID} />,
			);

			await fireEvent.changeText(
				screen.getByLabelText(MESSAGES.common.fields.commonName),
				BLUE_JAY_INVALID,
			);

			await fireEvent.press(
				getByRole("button", { name: MESSAGES.common.actions.submit }),
			);

			expect(
				await findByText(MESSAGES.sightings.errors.invalidBird),
			).toBeOnTheScreen();

			expect(mockCreateSighting).not.toHaveBeenCalled();
		});

		test("Displays expected search results if text entered", async () => {
			const { findByText, queryByText, getByText } = await renderWithClient(
				<SightingForm userId={USER_ID} />,
			);

			// Check that search results do not appear if input is empty
			expect(queryByText(MESSAGES.sightings.form.select)).not.toBeOnTheScreen();

			// Add invalid bird name ('Blu Jay') to display results
			await fireEvent.changeText(
				screen.getByLabelText(MESSAGES.common.fields.commonName),
				BLUE_JAY_INVALID,
			);

			// Check that search results component has entered screen
			expect(
				await findByText(MESSAGES.sightings.form.select),
			).toBeOnTheScreen();

			// Expected: 'Blue Jay'
			expect(getByText(BLUE_JAY_VALID)).toBeOnTheScreen();
			// Not expected: 'Green Heron'
			expect(queryByText(BIRD_GREEN_HERON.commonName)).not.toBeOnTheScreen();
		});

		test("Search results leave screen after user selects a bird", async () => {
			const { findByRole, queryByText } = await renderWithClient(
				<SightingForm userId={USER_ID} />,
			);

			// Enter 'Green Heron' into input, then press pressable list item
			await fireEvent.changeText(
				screen.getByLabelText(MESSAGES.common.fields.commonName),
				BIRD_GREEN_HERON.commonName,
			);

			const pressable = await findByRole("button", {
				name: BIRD_GREEN_HERON.commonName,
			});

			await fireEvent.press(pressable);

			// Check that search results component has left the screen
			expect(queryByText(MESSAGES.sightings.form.select)).not.toBeOnTheScreen();
		});
	});

	describe("Date input", () => {
		test("rejects out of range date and displays correct error message", async () => {
			const { findByText } = await renderWithClient(
				<SightingForm userId={USER_ID} />,
			);
			const twoYearsAgo = DateTime.now().minus({ years: 2 }).toJSDate();

			await pickDate(twoYearsAgo);
			await submitValidForm();

			expect(
				await findByText(MESSAGES.sightings.errors.invalidDate),
			).toBeOnTheScreen();
			expect(mockCreateSighting).not.toHaveBeenCalled();
		});
	});

	describe("Notes input", () => {
		test("rejects notes over character limit and displays correct error message", async () => {
			const { findByText, getByLabelText, getByRole } = await renderWithClient(
				<SightingForm userId={USER_ID} />,
			);

			// Create 151-character string
			const invalidNote = new Array(UI.validation.notesCharLimit + 2).join("x");

			await fireEvent.changeText(
				getByLabelText(MESSAGES.common.fields.commonName),
				BIRD_GREEN_HERON.commonName,
			);
			await fireEvent.changeText(
				getByLabelText(MESSAGES.common.fields.notes),
				invalidNote,
			);
			await fireEvent.press(
				getByRole("button", { name: MESSAGES.common.actions.submit }),
			);

			expect(
				await findByText(MESSAGES.sightings.errors.notesTooLong),
			).toBeOnTheScreen();
			expect(mockCreateSighting).not.toHaveBeenCalled();
		});
	});

	test("pending state displays loader and disables button", async () => {
		mockCreateSighting.mockReturnValue(new Promise(() => {}));

		const { findByText, getByRole } = await renderWithClient(
			<SightingForm userId={USER_ID} />,
		);

		await submitValidForm();

		expect(
			await findByText(MESSAGES.common.actions.submitting),
		).toBeOnTheScreen();
		expect(
			getByRole("button", { name: MESSAGES.common.actions.submitting }),
		).toBeDisabled();
	});

	test("displays error message if a server error occurs", async () => {
		mockCreateSighting.mockRejectedValue(
			new Error(MESSAGES.common.errors.appwriteUnexpected),
		);

		const { findByText } = await renderWithClient(
			<SightingForm userId={USER_ID} />,
		);

		await submitValidForm();

		expect(
			await findByText(MESSAGES.common.errors.appwriteUnexpected),
		).toBeOnTheScreen();

		expect(mockPush).not.toHaveBeenCalled();
	});

	describe("Form submission", () => {
		test("calls createSighting with valid inputs", async () => {
			await renderWithClient(<SightingForm userId={USER_ID} />);

			const sightingDate = DateTime.now()
				.minus({ days: 3 })
				.startOf("day")
				.toJSDate();

			await pickDate(sightingDate);
			await submitValidForm();

			expect(mockCreateSighting).toHaveBeenCalledTimes(1);
			expect(mockCreateSighting).toHaveBeenCalledWith({
				userId: USER_ID,
				formValues: expect.objectContaining({
					commonName: BIRD_GREEN_HERON.commonName,
					date: sightingDate,
					notes: SIGHTING_GREEN_HERON.notes,
				}),
			});
		});

		test("navigates to the sightings list after a successful submit", async () => {
			await renderWithClient(<SightingForm userId={USER_ID} />);

			await submitValidForm();

			expect(mockPush).toHaveBeenCalledWith("/sightings");
		});

		test("refreshes the cached sightings list after a successful submit", async () => {
			// Match the app's long staleTime so only invalidation can trigger a refetch
			const queryClient = createTestQueryClient({
				defaultOptions: { queries: { staleTime: Number.POSITIVE_INFINITY } },
			});
			mockGetListData
				.mockResolvedValueOnce(MOCK_EMPTY_LIST_PAGE)
				.mockResolvedValueOnce(MOCK_LIST_PAGE_SIGHTINGS);

			const { findByText } = await renderWithClient(
				<View>
					<SightingForm userId={USER_ID} />
					<List table="sightings" userId={USER_ID} />
				</View>,
				queryClient,
			);

			expect(await findByText(MESSAGES.sightings.empty.list)).toBeOnTheScreen();

			await submitValidForm();

			expect(await findByText(BIRD_GREEN_HERON.commonName)).toBeOnTheScreen();
			expect(mockGetListData).toHaveBeenCalledTimes(2);
		});
	});
});
