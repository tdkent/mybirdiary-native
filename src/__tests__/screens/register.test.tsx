import { render, screen, userEvent } from "@testing-library/react-native";
import { renderRouter } from "expo-router/build/testing-library/index.js";
import LoginScreen from "@/app/(auth)/login";
import RegisterScreen from "@/app/(auth)/register";
import { MESSAGES } from "@/constants/messages";

jest.mock("@/hooks/use-auth", () => ({
	useAuth: jest.fn().mockReturnValue({
		error: null,
		setAuthError: jest.fn(),
	}),
}));

describe("RegisterScreen", () => {
	test("provides the correct navigation link to login", async () => {
		await renderRouter({
			index: RegisterScreen,
			login: LoginScreen,
		});

		const user = userEvent.setup();
		await user.press(
			screen.getByRole("link", { name: MESSAGES.auth.links.signIn }),
		);

		expect(screen).toHavePathname("/login");
	});

	test("displays the expected screen heading", async () => {
		const { getByText } = await render(<RegisterScreen />);
		expect(getByText(MESSAGES.auth.titles.register)).toBeOnTheScreen();
	});
});
