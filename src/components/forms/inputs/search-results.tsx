import { Pressable, View } from "react-native";
import ThemedText from "@/components/ui/themed-text";
import { MESSAGES } from "@/constants/messages";

interface Props {
	currBirdName: string;
	displayItems: {
		id: string;
		commonName: string;
	}[];
	setBirdValue: (birdName: string) => void;
}

export default function SearchResults({
	currBirdName,
	displayItems,
	setBirdValue,
}: Props) {
	return (
		<View className="my-2">
			{currBirdName ? (
				<View>
					<ThemedText>{MESSAGES.sightings.fields.selectBird}</ThemedText>
					<View>
						{displayItems.length ? (
							displayItems.map(({ id, commonName }) => (
								<Pressable
									key={id}
									onPress={() => {
										setBirdValue(commonName);
									}}
									role="button"
								>
									<ThemedText>{commonName}</ThemedText>
								</Pressable>
							))
						) : (
							<ThemedText>{MESSAGES.sightings.empty.search}</ThemedText>
						)}
					</View>
				</View>
			) : null}
		</View>
	);
}
