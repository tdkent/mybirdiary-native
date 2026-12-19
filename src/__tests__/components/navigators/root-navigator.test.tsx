import { screen, userEvent } from "@testing-library/react-native";
import { renderRouter } from "expo-router/build/testing-library/index.js";
import type { ReactElement } from "react";
import { Text } from "react-native";
import RootNavigator from "@/components/navigators/root-navigator";
import { MESSAGES } from "@/constants/messages";
import { useAuth } from "@/hooks/use-auth";
import { MOCK_DEFAULT_AUTH_CONTEXT } from "@/test/mocks";

jest.mock("@/hooks/use-auth", () => ({
	useAuth: jest.fn(),
}));

const mockUseAuth = jest.mocked(useAuth);

const TEST_ERROR = "test render error";
const SCREEN_TEXT = "Rendered screen";

function ThrowingScreen(): never {
	throw new Error(TEST_ERROR);
}

/** Render the root navigator with `index` as its only screen. */
const renderWithIndex = (index: () => ReactElement | null) =>
	renderRouter({ _layout: RootNavigator, index });

describe("RootNavigator screen error boundary", () => {
	beforeEach(() => {
		jest.spyOn(console, "warn").mockImplementation(() => {});
		jest.spyOn(console, "error").mockImplementation(() => {});
		mockUseAuth.mockReturnValue(MOCK_DEFAULT_AUTH_CONTEXT);
	});

	test("renders the fallback with the error message when a screen throws", async () => {
		await renderWithIndex(ThrowingScreen);

		expect(
			screen.getByText(MESSAGES.errorBoundary.titles.index),
		).toBeOnTheScreen();
		expect(screen.getByText(TEST_ERROR)).toBeOnTheScreen();
	});

	test("shows the unknown error message when a non-Error is thrown", async () => {
		await renderWithIndex(() => {
			throw "not an error";
		});

		expect(screen.getByText(MESSAGES.common.errors.unknown)).toBeOnTheScreen();
	});

	test("pressing retry re-renders the screen", async () => {
		let shouldThrow = true;

		await renderWithIndex(() => {
			if (shouldThrow) throw new Error(TEST_ERROR);
			return <Text>{SCREEN_TEXT}</Text>;
		});

		shouldThrow = false;

		const user = userEvent.setup();
		await user.press(
			screen.getByRole("button", {
				name: MESSAGES.common.actions.retry,
			}),
		);

		expect(await screen.findByText(SCREEN_TEXT)).toBeOnTheScreen();
		expect(
			screen.queryByText(MESSAGES.errorBoundary.titles.index),
		).not.toBeOnTheScreen();
	});

	test("offers a link home when there is no screen to go back to", async () => {
		await renderWithIndex(ThrowingScreen);

		expect(
			screen.getByRole("link", { name: MESSAGES.common.actions.home }),
		).toBeOnTheScreen();
	});
});
