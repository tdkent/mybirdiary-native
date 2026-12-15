import { Image, type ImageProps } from "expo-image";
import { View } from "react-native";
import { withUniwind } from "uniwind";
import ImageAttribution from "@/components/common/image-attribution";
import { CONFIG } from "@/constants/config";
import type { BirdImage as BirdImg } from "@/types/db";

const StyledExpoImage = withUniwind(Image);

export default function BirdImage({
	birdImg,
	accessibilityLabel,
	showAttribution,
	priority,
	recyclingKey,
}: {
	birdImg: BirdImg;
	accessibilityLabel: string;
	showAttribution?: boolean;
	priority?: ImageProps["priority"];
	recyclingKey?: string;
}) {
	// Each image has these fixed width variants
	const IMAGE_WIDTHS = [320, 800, 1280];

	const DISPLAY_ASPECT_RATIO = 5 / 3;

	// Source array so expo picks image nearest to container size/scale.
	const imgSource = IMAGE_WIDTHS.map((width) => {
		return {
			uri: `${CONFIG.CDN_URL}/${birdImg.imageKey}@${width}.webp`,
			width,
			height: Math.round(width / DISPLAY_ASPECT_RATIO),
			scale: 1,
		};
	});

	return (
		<View className="w-full aspect-5/3 mt-20 bg-gray-500 flex gap-2">
			<StyledExpoImage
				source={imgSource}
				className="w-full h-full object-cover"
				accessible
				accessibilityRole="image"
				accessibilityLabel={accessibilityLabel}
				cachePolicy="memory-disk"
				priority={priority}
				recyclingKey={recyclingKey}
			/>
			{showAttribution && <ImageAttribution birdImage={birdImg} />}
		</View>
	);
}
