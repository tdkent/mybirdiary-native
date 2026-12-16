import Fuse from "fuse.js";
import type { Dispatch, SetStateAction } from "react";
import type { Noop } from "react-hook-form";
import { View } from "react-native";
import SearchResults from "@/components/forms/inputs/search-results";
import ThemedTextInput from "@/components/ui/themed-text-input";
import birds from "@/constants/bird-search.json";
import { MESSAGES } from "@/constants/messages";

interface Props {
	onBlur: Noop;
	onChange: (text: string) => unknown;
	currBirdName: string;
	value: string;
	disabled: boolean;
	errors: string | undefined;
	setBirdValue: (birdName: string) => void;
	selected: boolean;
	setSelected: Dispatch<SetStateAction<boolean>>;
}

// fuse.js
const fuse = new Fuse(birds, {
	keys: ["commonName"],
	threshold: 0.3,
	includeScore: true,
});

export default function BirdInput({
	onBlur,
	onChange,
	currBirdName,
	value,
	disabled,
	errors,
	setBirdValue,
	selected,
	setSelected,
}: Props) {
	const results = currBirdName ? fuse.search(currBirdName) : [];

	// do not display if input contains a valid bird
	// limit to 6 search results
	const displayItems =
		!selected && results.length > 0
			? results.map(({ item }) => item).slice(0, 6)
			: null;

	return (
		<View>
			<ThemedTextInput
				onBlur={onBlur}
				onChangeText={onChange}
				value={value}
				disabled={disabled}
				label={MESSAGES.common.fields.commonName}
				validationError={errors}
			/>

			{displayItems && (
				<SearchResults
					displayItems={displayItems}
					setBirdValue={setBirdValue}
					setSelected={setSelected}
				/>
			)}
		</View>
	);
}
