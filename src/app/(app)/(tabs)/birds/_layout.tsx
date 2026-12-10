import { Stack } from "expo-router";
import { MESSAGES } from "@/constants/messages";
import { DEFAULT_HEADER_OPTIONS } from "@/constants/navigation";

export default function BirdsLayout() {
	return (
		<Stack screenOptions={DEFAULT_HEADER_OPTIONS}>
			<Stack.Screen
				name="index"
				options={{
					title: MESSAGES.birds.titles.index,
				}}
			/>
			<Stack.Screen
				name="[id]"
				options={{
					title: MESSAGES.birds.titles.details,
				}}
			/>
			<Stack.Screen
				name="families/index"
				options={{
					title: MESSAGES.birdFamilies.titles.index,
				}}
			/>
			<Stack.Screen
				name="families/[id]"
				options={{
					title: MESSAGES.birdFamilies.titles.details,
				}}
			/>
			<Stack.Screen
				name="orders/index"
				options={{
					title: MESSAGES.birdOrders.titles.index,
				}}
			/>
			<Stack.Screen
				name="orders/[id]"
				options={{
					title: MESSAGES.birdOrders.titles.details,
				}}
			/>
		</Stack>
	);
}
