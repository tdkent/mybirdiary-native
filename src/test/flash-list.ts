import { act } from "@testing-library/react-native";

/**
 * Let FlashList finish loading inside `act`.
 *
 * After its first layout, FlashList sets its loaded state in an animation
 * frame, which the React Native Jest preset runs as `setTimeout(..., 0)`. A test
 * that ends as soon as rows appear leaves that frame pending, and when it fires
 * after the test, React warns "An update to ForwardRef(FlashList) inside a test
 * was not wrapped in act(...)". Await this once the rows are on screen.
 * Frames run in the order they're requested, so FlashList's runs before this
 * one resolves.
 */
export async function flushFlashList() {
	await act(async () => {
		await new Promise<void>((resolve) => {
			requestAnimationFrame(() => resolve());
		});
	});
}
