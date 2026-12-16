import type { Dispatch, SetStateAction } from "react";
import { Pressable, View } from "react-native";
import ThemedText from "@/components/ui/themed-text";
import { MESSAGES } from "@/constants/messages";

interface Props {
	displayItems: {
		id: string;
		commonName: string;
	}[];
	setBirdValue: (birdName: string) => void;
	setSelected: Dispatch<SetStateAction<boolean>>;
}

export default function SearchResults({
	displayItems,
	setBirdValue,
	setSelected,
}: Props) {
	return (
		<View className="my-2">
			<ThemedText>{MESSAGES.sightings.form.select}</ThemedText>
			<View>
				{displayItems.map(({ id, commonName }) => (
					<Pressable
						key={id}
						onPress={() => {
							setBirdValue(commonName);
							setSelected(true);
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
