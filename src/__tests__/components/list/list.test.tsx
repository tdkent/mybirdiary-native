import List from "@/components/list/list";
import { MESSAGES } from "@/constants/messages";
import { getListData } from "@/services/api/list";
import {
	BIRD_FAMILY_ACCIPITRIDAE,
	BIRD_FAMILY_ARDEIDAE,
	BIRD_FAMILY_OR_ORDER_SORT_COLUMN,
	BIRD_GREAT_BLUE_HERON,
	BIRD_GREEN_HERON,
	BIRD_ORDER_ACCIPITRIFORMES,
	BIRD_ORDER_PELECANIFORMES,
	BIRD_SORT_COLUMN,
	SIGHTING_SORT_COLUMN,
	USER_ID,
} from "@/test/fixtures";
import { flushFlashList } from "@/test/flash-list";
import {
	MOCK_EMPTY_LIST_PAGE,
	MOCK_LIST_PAGE_BIRD_FAMILIES,
	MOCK_LIST_PAGE_BIRD_ORDERS,
	MOCK_LIST_PAGE_BIRDS,
	MOCK_LIST_PAGE_SIGHTINGS,
} from "@/test/mocks";
import { renderWithClient } from "@/test/query-client";

jest.mock("@/services/api/list");

const mockGetListData = jest.mocked(getListData);

describe("List", () => {
	describe("query states", () => {
		test("renders a loading component", async () => {
			mockGetListData.mockReturnValue(new Promise(() => {}));

			const { getByText } = await renderWithClient(
				<List table="birds" sort={BIRD_SORT_COLUMN} />,
			);

			expect(getByText(MESSAGES.common.loading)).toBeOnTheScreen();
		});

		test("displays error message if an error occurs", async () => {
			mockGetListData.mockRejectedValue(
				new Error(MESSAGES.common.errors.appwriteUnexpected),
			);

			const { findByText } = await renderWithClient(
				<List table="birds" sort={BIRD_SORT_COLUMN} />,
			);

			expect(
				await findByText(MESSAGES.common.errors.appwriteUnexpected),
			).toBeOnTheScreen();
		});

		test("displays alternate text if list contains no items", async () => {
			mockGetListData.mockResolvedValue(MOCK_EMPTY_LIST_PAGE);

			const { findByText } = await renderWithClient(
				<List table="birds" sort={BIRD_SORT_COLUMN} />,
			);

			expect(await findByText(MESSAGES.common.empty.list)).toBeOnTheScreen();
		});
	});

	describe("birds", () => {
		test("displays list items", async () => {
			mockGetListData.mockResolvedValue(MOCK_LIST_PAGE_BIRDS);

			const { findByText, getByText } = await renderWithClient(
				<List table="birds" sort={BIRD_SORT_COLUMN} />,
			);

			expect(await findByText(BIRD_GREEN_HERON.commonName)).toBeOnTheScreen();
			await flushFlashList();
			expect(getByText(BIRD_GREAT_BLUE_HERON.commonName)).toBeOnTheScreen();
			expect(mockGetListData).toHaveBeenCalledWith({
				table: "birds",
				pageParam: null,
				sort: BIRD_SORT_COLUMN,
			});
		});

		test("uses the correct cache keys", async () => {
			mockGetListData.mockResolvedValue(MOCK_LIST_PAGE_BIRDS);

			const { findByText, queryClient } = await renderWithClient(
				<List table="birds" sort={BIRD_SORT_COLUMN} />,
			);
			await findByText(BIRD_GREEN_HERON.commonName);
			await flushFlashList();

			expect(
				queryClient.getQueryData([
					"birds",
					"list",
					{ sort: BIRD_SORT_COLUMN.id },
				]),
			).toEqual({
				pages: [MOCK_LIST_PAGE_BIRDS],
				pageParams: [null],
			});
		});
	});

	describe("birdFamilies", () => {
		test("displays list items", async () => {
			mockGetListData.mockResolvedValue(MOCK_LIST_PAGE_BIRD_FAMILIES);

			const { findByText, getByText } = await renderWithClient(
				<List table="birdFamilies" sort={BIRD_FAMILY_OR_ORDER_SORT_COLUMN} />,
			);

			expect(
				await findByText(BIRD_FAMILY_ACCIPITRIDAE.commonName),
			).toBeOnTheScreen();
			await flushFlashList();
			expect(getByText(BIRD_FAMILY_ARDEIDAE.commonName)).toBeOnTheScreen();
			expect(mockGetListData).toHaveBeenCalledWith({
				table: "birdFamilies",
				pageParam: null,
				sort: BIRD_FAMILY_OR_ORDER_SORT_COLUMN,
			});
		});

		test("uses the correct cache keys", async () => {
			mockGetListData.mockResolvedValue(MOCK_LIST_PAGE_BIRD_FAMILIES);

			const { findByText, queryClient } = await renderWithClient(
				<List table="birdFamilies" sort={BIRD_FAMILY_OR_ORDER_SORT_COLUMN} />,
			);
			await findByText(BIRD_FAMILY_ACCIPITRIDAE.commonName);
			await flushFlashList();

			expect(
				queryClient.getQueryData([
					"birdFamilies",
					"list",
					{ sort: BIRD_FAMILY_OR_ORDER_SORT_COLUMN.id },
				]),
			).toEqual({
				pages: [MOCK_LIST_PAGE_BIRD_FAMILIES],
				pageParams: [null],
			});
		});
	});

	describe("birdOrders", () => {
		test("displays list items", async () => {
			mockGetListData.mockResolvedValue(MOCK_LIST_PAGE_BIRD_ORDERS);

			const { findByText, getByText } = await renderWithClient(
				<List table="birdOrders" sort={BIRD_FAMILY_OR_ORDER_SORT_COLUMN} />,
			);

			expect(
				await findByText(BIRD_ORDER_ACCIPITRIFORMES.commonName),
			).toBeOnTheScreen();
			await flushFlashList();
			expect(getByText(BIRD_ORDER_PELECANIFORMES.commonName)).toBeOnTheScreen();
			expect(mockGetListData).toHaveBeenCalledWith({
				table: "birdOrders",
				pageParam: null,
				sort: BIRD_FAMILY_OR_ORDER_SORT_COLUMN,
			});
		});

		test("uses the correct cache keys", async () => {
			mockGetListData.mockResolvedValue(MOCK_LIST_PAGE_BIRD_ORDERS);

			const { findByText, queryClient } = await renderWithClient(
				<List table="birdOrders" sort={BIRD_FAMILY_OR_ORDER_SORT_COLUMN} />,
			);
			await findByText(BIRD_ORDER_ACCIPITRIFORMES.commonName);
			await flushFlashList();

			expect(
				queryClient.getQueryData([
					"birdOrders",
					"list",
					{ sort: BIRD_FAMILY_OR_ORDER_SORT_COLUMN.id },
				]),
			).toEqual({
				pages: [MOCK_LIST_PAGE_BIRD_ORDERS],
				pageParams: [null],
			});
		});
	});

	describe("sightings", () => {
		test("displays list items", async () => {
			mockGetListData.mockResolvedValue(MOCK_LIST_PAGE_SIGHTINGS);

			const { findByText, getByText } = await renderWithClient(
				<List table="sightings" userId={USER_ID} sort={SIGHTING_SORT_COLUMN} />,
			);

			expect(await findByText(BIRD_GREEN_HERON.commonName)).toBeOnTheScreen();
			await flushFlashList();
			expect(getByText(BIRD_GREAT_BLUE_HERON.commonName)).toBeOnTheScreen();
			expect(mockGetListData).toHaveBeenCalledWith({
				table: "sightings",
				pageParam: null,
				sort: SIGHTING_SORT_COLUMN,
			});
		});

		test("uses the correct cache keys", async () => {
			mockGetListData.mockResolvedValue(MOCK_LIST_PAGE_SIGHTINGS);

			const { findByText, queryClient } = await renderWithClient(
				<List table="sightings" userId={USER_ID} sort={SIGHTING_SORT_COLUMN} />,
			);
			await findByText(BIRD_GREEN_HERON.commonName);
			await flushFlashList();

			expect(mockGetListData).toHaveBeenCalledWith({
				table: "sightings",
				pageParam: null,
				sort: SIGHTING_SORT_COLUMN,
			});
			expect(
				queryClient.getQueryData([
					"sightings",
					USER_ID,
					"list",
					{ sort: SIGHTING_SORT_COLUMN.id },
				]),
			).toEqual({
				pages: [MOCK_LIST_PAGE_SIGHTINGS],
				pageParams: [null],
			});
		});
	});
});
