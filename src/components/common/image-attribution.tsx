import { Link } from "expo-router";
import { openBrowserAsync } from "expo-web-browser";
import ThemedText from "@/components/ui/themed-text";
import { isImageLicense, LICENSES } from "@/constants/licenses";
import { MESSAGES } from "@/constants/messages";
import type { BirdImage } from "@/types/db";

export default function ImageAttribution({
	birdImage,
}: {
	birdImage: BirdImage;
}) {
	const { author, license } = birdImage;

	if (!isImageLicense(license)) {
		return (
			<ThemedText variant="small">
				{author}, {MESSAGES.common.imageSource}
			</ThemedText>
		);
	}

	const { href, label } = LICENSES[license];

	return (
		<ThemedText variant="small">
			{author},{" "}
			{href ? (
				<Link
					href={href}
					onPress={(e) => {
						e.preventDefault();
						openBrowserAsync(href);
					}}
				>
					{label}
				</Link>
			) : (
				label
			)}
			, {MESSAGES.common.imageSource}
		</ThemedText>
	);
}
