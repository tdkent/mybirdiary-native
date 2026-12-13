import { useQuery } from "@tanstack/react-query";
import { Link } from "expo-router";
import { View } from "react-native";
import BirdImage from "@/components/common/bird-image";
import DescriptionList from "@/components/details/description-list";
import ThemedText from "@/components/ui/themed-text";
import { MESSAGES } from "@/constants/messages";
import { TABLES } from "@/constants/tables";
import { queryKeys } from "@/lib/query-keys";
import { getDetailsData } from "@/services/api/details";
import type { TableName } from "@/types/db";

/** Renders details screen heading, image and description list. */
export default function Details<T extends TableName>({
	table,
	rowId,
	userId,
}: {
	table: T;
	userId?: string;
	rowId: string;
}) {
	const { data, error, isError, isPending } = useQuery({
		queryKey: queryKeys.detail({ table, userId, rowId }),
		queryFn: () =>
			getDetailsData({
				table,
				rowId,
			}),
	});

	if (isPending) {
		return <ThemedText>{MESSAGES.common.loading}</ThemedText>;
	}

	if (isError) {
		return <ThemedText>{error.message}</ThemedText>;
	}

	const { viewAllHref, details } = TABLES[table];
	const { headingText, descriptionList, images } = details(data);

	return (
		<View className="flex gap-4">
			<ThemedText variant="heading">{headingText}</ThemedText>

			{images?.primary && (
				<BirdImage
					birdImg={images.primary}
					accessibilityLabel={images.accessibilityLabel}
					showAttribution
					priority="high"
				/>
			)}

			<Link dismissTo href={viewAllHref}>
				<ThemedText>{MESSAGES[table].links.viewAll}</ThemedText>
			</Link>

			<DescriptionList descriptionList={descriptionList} />
		</View>
	);
}
