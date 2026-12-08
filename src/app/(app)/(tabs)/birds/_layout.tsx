import { Stack } from "expo-router";
import { DEFAULT_HEADER_OPTIONS } from "@/constants/navigation";

export default function BirdsLayout() {
	return (
		<Stack screenOptions={DEFAULT_HEADER_OPTIONS}>
			<Stack.Screen
				name="index"
				options={{
					title: "Birdpedia",
				}}
			/>
			<Stack.Screen
				name="[id]"
				options={{
					title: "Bird Details",
				}}
			/>
			<Stack.Screen
				name="families/index"
				options={{
					title: "Bird Families",
				}}
			/>
			<Stack.Screen
				name="families/[id]"
				options={{
					title: "Bird Family Details",
				}}
			/>
			<Stack.Screen
				name="orders/index"
				options={{
					title: "Bird Orders",
				}}
			/>
			<Stack.Screen
				name="orders/[id]"
				options={{
					title: "Bird Order Details",
				}}
			/>
		</Stack>
	);
}
