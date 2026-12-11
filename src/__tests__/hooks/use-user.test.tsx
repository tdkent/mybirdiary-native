import { renderHook } from "@testing-library/react-native";
import { MESSAGES } from "@/constants/messages";
import { useUser } from "@/hooks/use-user";
import { MOCK_DEFAULT_AUTH_CONTEXT, MOCK_USER } from "@/test/mocks";

const mockUseAuth = jest.fn();

jest.mock("@/hooks/use-auth", () => ({
	useAuth: () => mockUseAuth(),
}));

describe("useUser", () => {
	test("throws error if user is null", async () => {
		mockUseAuth.mockReturnValue(MOCK_DEFAULT_AUTH_CONTEXT);

		await expect(renderHook(() => useUser())).rejects.toThrow(
			MESSAGES.auth.errors.authError,
		);
	});

	test("returns user if user is signed in", async () => {
		mockUseAuth.mockReturnValue({
			...MOCK_DEFAULT_AUTH_CONTEXT,
			user: MOCK_USER,
		});

		const { result } = await renderHook(() => useUser());

		expect(result.current).toEqual(MOCK_USER);
	});
});
