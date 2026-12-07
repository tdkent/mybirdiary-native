import { Pressable } from "react-native";
import ThemedText from "@/components/ui/themed-text";

interface Props {
	disabled: boolean;
	label: string;
	onPress: () => void;
}

export default function ThemedButton({ disabled, label, onPress }: Props) {
	return (
		<Pressable
			className="bg-blue-500 px-6 py-3 rounded-lg active:opacity-80 focus:ring-2 focus:ring-blue-300"
			disabled={disabled}
			onPress={onPress}
			role="button"
		>
			<ThemedText>{label}</ThemedText>
		</Pressable>
	);
}
