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
	MOCK_APPWRITE_LIST_BIRD_FAMILIES,
	MOCK_APPWRITE_LIST_BIRD_ORDERS,
	MOCK_APPWRITE_LIST_BIRDS,
	MOCK_APPWRITE_LIST_SIGHTINGS,
	MOCK_EMPTY_APPWRITE_LIST,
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
			mockGetListData.mockResolvedValue(MOCK_EMPTY_APPWRITE_LIST as never);

			const { findByText } = await renderWithClient(<List table="birds" />);

			expect(await findByText(MESSAGES.common.empty.list)).toBeOnTheScreen();
		});
	});

	describe("birds", () => {
		test("displays list items", async () => {
			mockGetListData.mockResolvedValue(MOCK_APPWRITE_LIST_BIRDS as never);

			const { findByText, getByText } = await renderWithClient(
				<List table="birds" />,
			);

			expect(await findByText(BIRD_GREEN_HERON.commonName)).toBeOnTheScreen();
			expect(getByText(BIRD_GREAT_BLUE_HERON.commonName)).toBeOnTheScreen();
			expect(mockGetListData).toHaveBeenCalledWith("birds");
		});

		test("uses the correct cache keys", async () => {
			mockGetListData.mockResolvedValue(MOCK_APPWRITE_LIST_BIRDS as never);

			const { findByText, queryClient } = await renderWithClient(
				<List table="birds" />,
			);
			await findByText(BIRD_GREEN_HERON.commonName);

			expect(queryClient.getQueryData(["birds", "list"])).toEqual(
				MOCK_APPWRITE_LIST_BIRDS,
			);
		});
	});

	describe("birdFamilies", () => {
		test("displays list items", async () => {
			mockGetListData.mockResolvedValue(
				MOCK_APPWRITE_LIST_BIRD_FAMILIES as never,
			);

			const { findByText, getByText } = await renderWithClient(
				<List table="birdFamilies" />,
			);

			expect(
				await findByText(BIRD_FAMILY_ACCIPITRIDAE.commonName),
			).toBeOnTheScreen();
			expect(getByText(BIRD_FAMILY_ARDEIDAE.commonName)).toBeOnTheScreen();
			expect(mockGetListData).toHaveBeenCalledWith("birdFamilies");
		});

		test("uses the correct cache keys", async () => {
			mockGetListData.mockResolvedValue(
				MOCK_APPWRITE_LIST_BIRD_FAMILIES as never,
			);

			const { findByText, queryClient } = await renderWithClient(
				<List table="birdFamilies" />,
			);
			await findByText(BIRD_FAMILY_ACCIPITRIDAE.commonName);

			expect(queryClient.getQueryData(["birdFamilies", "list"])).toEqual(
				MOCK_APPWRITE_LIST_BIRD_FAMILIES,
			);
		});
	});

	describe("birdOrders", () => {
		test("displays list items", async () => {
			mockGetListData.mockResolvedValue(
				MOCK_APPWRITE_LIST_BIRD_ORDERS as never,
			);

			const { findByText, getByText } = await renderWithClient(
				<List table="birdOrders" />,
			);

			expect(
				await findByText(BIRD_ORDER_ACCIPITRIFORMES.commonName),
			).toBeOnTheScreen();
			expect(getByText(BIRD_ORDER_PELECANIFORMES.commonName)).toBeOnTheScreen();
			expect(mockGetListData).toHaveBeenCalledWith("birdOrders");
		});

		test("uses the correct cache keys", async () => {
			mockGetListData.mockResolvedValue(
				MOCK_APPWRITE_LIST_BIRD_ORDERS as never,
			);

			const { findByText, queryClient } = await renderWithClient(
				<List table="birdOrders" />,
			);
			await findByText(BIRD_ORDER_ACCIPITRIFORMES.commonName);

			expect(queryClient.getQueryData(["birdOrders", "list"])).toEqual(
				MOCK_APPWRITE_LIST_BIRD_ORDERS,
			);
		});
	});

	describe("sightings", () => {
		test("displays list items", async () => {
			mockGetListData.mockResolvedValue(MOCK_APPWRITE_LIST_SIGHTINGS as never);

			const { findByText, getByText } = await renderWithClient(
				<List table="sightings" userId={USER_ID} />,
			);

			expect(await findByText(BIRD_GREEN_HERON.commonName)).toBeOnTheScreen();
			expect(getByText(BIRD_GREAT_BLUE_HERON.commonName)).toBeOnTheScreen();
			expect(mockGetListData).toHaveBeenCalledWith("sightings");
		});

		test("uses the correct cache keys", async () => {
			mockGetListData.mockResolvedValue(MOCK_APPWRITE_LIST_SIGHTINGS as never);

			const { findByText, queryClient } = await renderWithClient(
				<List table="sightings" userId={USER_ID} />,
			);
			await findByText(BIRD_GREEN_HERON.commonName);

			expect(mockGetListData).toHaveBeenCalledWith("sightings");
			expect(queryClient.getQueryData(["sightings", USER_ID, "list"])).toEqual(
				MOCK_APPWRITE_LIST_SIGHTINGS,
			);
		});
	});
});
