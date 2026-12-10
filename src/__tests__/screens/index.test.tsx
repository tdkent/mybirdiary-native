import { screen } from "@testing-library/react-native";
import { renderRouter } from "expo-router/build/testing-library/index.js";
import Index from "@/app";
import { useAuth } from "@/hooks/use-auth";
import { MOCK_DEFAULT_AUTH_CONTEXT, MOCK_USER } from "@/test/mocks";

jest.mock("@/hooks/use-auth", () => ({
	useAuth: jest.fn(),
}));

const mockUseAuth = jest.mocked(useAuth);

/** Render the index route with stub redirect targets. */
const renderIndex = () =>
	renderRouter({
		index: Index,
		login: () => null,
		"new-sighting": () => null,
	});

describe("Index", () => {
	it("does not redirect while authentication is being checked", async () => {
		mockUseAuth.mockReturnValue(MOCK_DEFAULT_AUTH_CONTEXT);

		await renderIndex();

		expect(screen).toHavePathname("/");
	});

	it("redirects authenticated users to the application", async () => {
		mockUseAuth.mockReturnValue({
			...MOCK_DEFAULT_AUTH_CONTEXT,
			isAuthChecked: true,
			user: MOCK_USER,
		});

		await renderIndex();

		expect(screen).toHavePathname("/new-sighting");
	});

	it("redirects unauthenticated users to login", async () => {
		mockUseAuth.mockReturnValue({
			...MOCK_DEFAULT_AUTH_CONTEXT,
			isAuthChecked: true,
		});

		await renderIndex();

		expect(screen).toHavePathname("/login");
	});
});
