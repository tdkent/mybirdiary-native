import { type Href, Link } from "expo-router";
import { Pressable } from "react-native";
import ThemedText from "@/components/ui/themed-text";

type ThemedButtonProps =
	| {
			label: string;
			onPress?: never;
			disabled?: never;
			isLink: boolean;
			href: Href;
	  }
	| {
			label: string;
			onPress: () => void;
			disabled?: boolean;
			isLink?: never;
			href?: never;
	  };

export default function ThemedButton({
	label,
	onPress,
	disabled,
	isLink,
	href,
}: ThemedButtonProps) {
	if (isLink) {
		return (
			<Link href={href} asChild>
				<Pressable
					className="bg-blue-500 px-6 py-3 rounded-lg active:opacity-80 focus:ring-2 focus:ring-blue-300"
					role="link"
				>
					<ThemedText>{label}</ThemedText>
				</Pressable>
			</Link>
		);
	}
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
