import { fireEvent, render } from "@testing-library/react-native";
import { openBrowserAsync } from "expo-web-browser";
import ImageAttribution from "@/components/common/image-attribution";
import { LICENSES } from "@/constants/licenses";
import { MESSAGES } from "@/constants/messages";
import { BIRD_GREEN_HERON_IMG } from "@/test/fixtures";

jest.mock("expo-web-browser", () => ({
	openBrowserAsync: jest.fn(),
}));

describe("ImageAttribution", () => {
	test("displays formatted attribution text", async () => {
		const { findByText } = await render(
			<ImageAttribution birdImage={BIRD_GREEN_HERON_IMG} />,
		);

		const { label } = LICENSES["cc-by-sa-4.0"];
		const attribution = `${BIRD_GREEN_HERON_IMG.author}, ${label}, ${MESSAGES.common.imageSource}`;

		expect(await findByText(attribution)).toBeOnTheScreen();
	});

	test("links to image license if license is CC", async () => {
		const { findByRole } = await render(
			<ImageAttribution birdImage={BIRD_GREEN_HERON_IMG} />,
		);

		const { label, href } = LICENSES["cc-by-sa-4.0"];
		const licenseLink = await findByRole("link", { name: label });

		expect(licenseLink).toBeOnTheScreen();

		await fireEvent.press(licenseLink);

		expect(openBrowserAsync).toHaveBeenCalledWith(href);
	});

	test("does not display link if image license is public domain", async () => {
		const { queryByRole } = await render(
			<ImageAttribution
				birdImage={{ ...BIRD_GREEN_HERON_IMG, license: "public-domain" }}
			/>,
		);

		const { label } = LICENSES["public-domain"];

		expect(queryByRole("link", { name: label })).toBeNull();
	});

	test("omits license if it is not a known license", async () => {
		const { findByText } = await render(
			<ImageAttribution
				birdImage={{
					...BIRD_GREEN_HERON_IMG,
					license: "constructor",
				}}
			/>,
		);

		const attribution = `${BIRD_GREEN_HERON_IMG.author}, ${MESSAGES.common.imageSource}`;

		expect(await findByText(attribution)).toBeOnTheScreen();
	});
});
