import AsyncStorage from "@react-native-async-storage/async-storage";
import { renderHook, waitFor } from "@testing-library/react-native";
import { Uniwind } from "uniwind";
import { UI } from "@/constants/ui";
import { useRestoreTheme } from "@/hooks/use-restore-theme";

const mockGetItem = jest.mocked(AsyncStorage.getItem);

describe("useRestoreTheme", () => {
	test("returns false until the stored theme is read", async () => {
		mockGetItem.mockReturnValueOnce(new Promise(() => {}));

		const { result } = await renderHook(() => useRestoreTheme());

		expect(result.current).toBe(false);
	});

	test.each(["light", "dark"] as const)(
		"restores a saved %s theme",
		async (theme) => {
			mockGetItem.mockResolvedValueOnce(theme);

			const { result } = await renderHook(() => useRestoreTheme());

			await waitFor(() => expect(result.current).toBe(true));
			expect(mockGetItem).toHaveBeenCalledWith(UI.storageKeys.theme);
			expect(Uniwind.setTheme).toHaveBeenCalledWith(theme);
		},
	);

	test.each([
		["no saved theme", null],
		["a saved system theme", "system"],
		["an unrecognized value", "sepia"],
	])("keeps the system theme with %s", async (_, saved) => {
		mockGetItem.mockResolvedValueOnce(saved);

		const { result } = await renderHook(() => useRestoreTheme());

		await waitFor(() => expect(result.current).toBe(true));
		expect(Uniwind.setTheme).not.toHaveBeenCalled();
	});

	test("finishes and keeps the system theme when the read fails", async () => {
		mockGetItem.mockRejectedValueOnce(new Error("Storage unavailable"));

		const { result } = await renderHook(() => useRestoreTheme());

		await waitFor(() => expect(result.current).toBe(true));
		expect(Uniwind.setTheme).not.toHaveBeenCalled();
	});

	test("reads storage only once across re-renders", async () => {
		mockGetItem.mockResolvedValueOnce("dark");

		const { result, rerender } = await renderHook(() => useRestoreTheme());
		await waitFor(() => expect(result.current).toBe(true));
		await rerender({});
		await rerender({});

		expect(mockGetItem).toHaveBeenCalledTimes(1);
		expect(Uniwind.setTheme).toHaveBeenCalledTimes(1);
	});
});
