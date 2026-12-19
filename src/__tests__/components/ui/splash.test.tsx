import { render } from "@testing-library/react-native";
import SplashScreenController from "@/components/ui/splash";
import { MOCK_DEFAULT_AUTH_CONTEXT } from "@/test/mocks";

const mockUseAuth = jest.fn();
const mockUseRestoreTheme = jest.fn();
const mockHide = jest.fn();

jest.mock("@/hooks/use-auth", () => ({
	useAuth: () => mockUseAuth(),
}));

jest.mock("@/hooks/use-restore-theme", () => ({
	useRestoreTheme: () => mockUseRestoreTheme(),
}));

jest.mock("expo-splash-screen", () => ({
	hide: () => mockHide(),
}));

describe("SplashScreenController", () => {
	test("hides the splash screen when auth and theme are both checked", async () => {
		mockUseAuth.mockReturnValue({
			...MOCK_DEFAULT_AUTH_CONTEXT,
			isAuthChecked: true,
		});
		mockUseRestoreTheme.mockReturnValue(true);

		await render(<SplashScreenController />);

		expect(mockHide).toHaveBeenCalledTimes(1);
	});

	test.each([
		["the theme is still loading", true, false],
		["auth is still being checked", false, true],
		["neither check is done", false, false],
	])("keeps the splash screen while %s", async (_, auth, theme) => {
		mockUseAuth.mockReturnValue({
			...MOCK_DEFAULT_AUTH_CONTEXT,
			isAuthChecked: auth,
		});
		mockUseRestoreTheme.mockReturnValue(theme);

		await render(<SplashScreenController />);

		expect(mockHide).not.toHaveBeenCalled();
	});

	test("hides the splash screen once the theme finishes loading", async () => {
		mockUseAuth.mockReturnValue({
			...MOCK_DEFAULT_AUTH_CONTEXT,
			isAuthChecked: true,
		});
		mockUseRestoreTheme.mockReturnValue(false);

		const { rerender } = await render(<SplashScreenController />);
		expect(mockHide).not.toHaveBeenCalled();

		mockUseRestoreTheme.mockReturnValue(true);
		await rerender(<SplashScreenController />);

		expect(mockHide).toHaveBeenCalledTimes(1);
	});
});
