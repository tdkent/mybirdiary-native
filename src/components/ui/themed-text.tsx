import { Text } from "react-native";

const TEXT_VARIANTS = {
	heading: "text-foreground text-center text-4xl font-semibold",
	p: "text-foreground text-center text-xl",
	small: "text-foreground text-xs",
};

interface Props {
	children: React.ReactNode;
	variant?: keyof typeof TEXT_VARIANTS;
}

export default function ThemedText({ children, variant = "p" }: Props) {
	return <Text className={TEXT_VARIANTS[variant]}>{children}</Text>;
}
