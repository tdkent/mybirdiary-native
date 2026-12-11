import { render, userEvent } from "@testing-library/react-native";
import GoBackButton from "@/components/common/go-back-button";
import { MESSAGES } from "@/constants/messages";

const mockBack = jest.fn();
const mockUseCanGoBack = jest.fn<boolean, []>();

jest.mock("expo-router", () => {
	const actual = jest.requireActual("expo-router");
	return {
		...actual,
		router: { ...actual.router, back: () => mockBack() },
		useCanGoBack: () => mockUseCanGoBack(),
	};
});

/** Render the button with `useCanGoBack()` returning `canGoBack`. */
const renderGoBackButton = (canGoBack: boolean) => {
	mockUseCanGoBack.mockReturnValue(canGoBack);
	return render(<GoBackButton />);
};

describe("GoBackButton", () => {
	test("shows the go back button when the router can go back", async () => {
		const { findByRole } = await renderGoBackButton(true);

		const backButton = await findByRole("button", {
			name: MESSAGES.common.actions.back,
		});

		expect(backButton).toBeOnTheScreen();
	});

	test("pressing go back calls router.back", async () => {
		const { findByRole } = await renderGoBackButton(true);

		const backButton = await findByRole("button", {
			name: MESSAGES.common.actions.back,
		});

		const user = userEvent.setup();
		await user.press(backButton);

		expect(mockBack).toHaveBeenCalledTimes(1);
	});

	test("shows the go home link when the router cannot go back", async () => {
		const { findByRole } = await renderGoBackButton(false);

		const homeLink = await findByRole("link", {
			name: MESSAGES.common.actions.home,
		});

		expect(homeLink).toBeOnTheScreen();
	});
});
