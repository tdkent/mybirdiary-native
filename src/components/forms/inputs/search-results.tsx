import { Pressable, View } from "react-native";
import ThemedText from "@/components/ui/themed-text";
import { MESSAGES } from "@/constants/messages";

interface Props {
	displayItems: {
		id: string;
		commonName: string;
	}[];
	setBirdValue: (birdName: string) => void;
}

export default function SearchResults({ displayItems, setBirdValue }: Props) {
	return (
		<View className="my-2">
			<ThemedText>{MESSAGES.sightings.form.select}</ThemedText>
			<View>
				{displayItems.map(({ id, commonName }) => (
					<Pressable
						key={id}
						onPress={() => {
							setBirdValue(commonName);
						}}
						role="button"
					>
						<ThemedText>{commonName}</ThemedText>
					</Pressable>
				))}
			</View>
		</View>
	);
}
