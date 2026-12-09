import { Stack } from "expo-router";
import { MESSAGES } from "@/constants/messages";
import { DEFAULT_HEADER_OPTIONS } from "@/constants/navigation";

export default function NewSightingLayout() {
	return (
		<Stack screenOptions={DEFAULT_HEADER_OPTIONS}>
			<Stack.Screen
				name="index"
				options={{
					title: MESSAGES.sightings.titles.new,
				}}
			/>
		</Stack>
	);
}
