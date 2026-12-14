import List from "@/components/list/list";
import { MESSAGES } from "@/constants/messages";
import { getListData } from "@/services/api/list";
import {
	BIRD_FAMILY_ACCIPITRIDAE,
	BIRD_FAMILY_ARDEIDAE,
	BIRD_GREAT_BLUE_HERON,
	BIRD_GREEN_HERON,
	BIRD_ORDER_ACCIPITRIFORMES,
	BIRD_ORDER_PELECANIFORMES,
	USER_ID,
} from "@/test/fixtures";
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

			const { getByText } = await renderWithClient(<List table="birds" />);

			expect(getByText(MESSAGES.common.loading)).toBeOnTheScreen();
		});

		test("displays error message if an error occurs", async () => {
			mockGetListData.mockRejectedValue(
				new Error(MESSAGES.common.errors.appwriteUnexpected),
			);

			const { findByText } = await renderWithClient(<List table="birds" />);

			expect(
				await findByText(MESSAGES.common.errors.appwriteUnexpected),
			).toBeOnTheScreen();
		});

		test("displays alternate text if list contains no items", async () => {
			mockGetListData.mockResolvedValue(MOCK_EMPTY_LIST_PAGE);

			const { findByText } = await renderWithClient(<List table="birds" />);

			expect(await findByText(MESSAGES.common.empty.list)).toBeOnTheScreen();
		});
	});

	describe("birds", () => {
		test("displays list items", async () => {
			mockGetListData.mockResolvedValue(MOCK_LIST_PAGE_BIRDS);

			const { findByText, getByText } = await renderWithClient(
				<List table="birds" />,
			);

			expect(await findByText(BIRD_GREEN_HERON.commonName)).toBeOnTheScreen();
			expect(getByText(BIRD_GREAT_BLUE_HERON.commonName)).toBeOnTheScreen();
			expect(mockGetListData).toHaveBeenCalledWith({
				table: "birds",
				pageParam: null,
			});
		});

		test("uses the correct cache keys", async () => {
			mockGetListData.mockResolvedValue(MOCK_LIST_PAGE_BIRDS);

			const { findByText, queryClient } = await renderWithClient(
				<List table="birds" />,
			);
			await findByText(BIRD_GREEN_HERON.commonName);

			expect(queryClient.getQueryData(["birds", "list"])).toEqual({
				pages: [MOCK_LIST_PAGE_BIRDS],
				pageParams: [null],
			});
		});
	});

	describe("birdFamilies", () => {
		test("displays list items", async () => {
			mockGetListData.mockResolvedValue(MOCK_LIST_PAGE_BIRD_FAMILIES);

			const { findByText, getByText } = await renderWithClient(
				<List table="birdFamilies" />,
			);

			expect(
				await findByText(BIRD_FAMILY_ACCIPITRIDAE.commonName),
			).toBeOnTheScreen();
			expect(getByText(BIRD_FAMILY_ARDEIDAE.commonName)).toBeOnTheScreen();
			expect(mockGetListData).toHaveBeenCalledWith({
				table: "birdFamilies",
				pageParam: null,
			});
		});

		test("uses the correct cache keys", async () => {
			mockGetListData.mockResolvedValue(MOCK_LIST_PAGE_BIRD_FAMILIES);

			const { findByText, queryClient } = await renderWithClient(
				<List table="birdFamilies" />,
			);
			await findByText(BIRD_FAMILY_ACCIPITRIDAE.commonName);

			expect(queryClient.getQueryData(["birdFamilies", "list"])).toEqual({
				pages: [MOCK_LIST_PAGE_BIRD_FAMILIES],
				pageParams: [null],
			});
		});
	});

	describe("birdOrders", () => {
		test("displays list items", async () => {
			mockGetListData.mockResolvedValue(MOCK_LIST_PAGE_BIRD_ORDERS);

			const { findByText, getByText } = await renderWithClient(
				<List table="birdOrders" />,
			);

			expect(
				await findByText(BIRD_ORDER_ACCIPITRIFORMES.commonName),
			).toBeOnTheScreen();
			expect(getByText(BIRD_ORDER_PELECANIFORMES.commonName)).toBeOnTheScreen();
			expect(mockGetListData).toHaveBeenCalledWith({
				table: "birdOrders",
				pageParam: null,
			});
		});

		test("uses the correct cache keys", async () => {
			mockGetListData.mockResolvedValue(MOCK_LIST_PAGE_BIRD_ORDERS);

			const { findByText, queryClient } = await renderWithClient(
				<List table="birdOrders" />,
			);
			await findByText(BIRD_ORDER_ACCIPITRIFORMES.commonName);

			expect(queryClient.getQueryData(["birdOrders", "list"])).toEqual({
				pages: [MOCK_LIST_PAGE_BIRD_ORDERS],
				pageParams: [null],
			});
		});
	});

	describe("sightings", () => {
		test("displays list items", async () => {
			mockGetListData.mockResolvedValue(MOCK_LIST_PAGE_SIGHTINGS);

			const { findByText, getByText } = await renderWithClient(
				<List table="sightings" userId={USER_ID} />,
			);

			expect(await findByText(BIRD_GREEN_HERON.commonName)).toBeOnTheScreen();
			expect(getByText(BIRD_GREAT_BLUE_HERON.commonName)).toBeOnTheScreen();
			expect(mockGetListData).toHaveBeenCalledWith({
				table: "sightings",
				pageParam: null,
			});
		});

		test("uses the correct cache keys", async () => {
			mockGetListData.mockResolvedValue(MOCK_LIST_PAGE_SIGHTINGS);

			const { findByText, queryClient } = await renderWithClient(
				<List table="sightings" userId={USER_ID} />,
			);
			await findByText(BIRD_GREEN_HERON.commonName);

			expect(mockGetListData).toHaveBeenCalledWith({
				table: "sightings",
				pageParam: null,
			});
			expect(queryClient.getQueryData(["sightings", USER_ID, "list"])).toEqual({
				pages: [MOCK_LIST_PAGE_SIGHTINGS],
				pageParams: [null],
			});
		});
	});
});
