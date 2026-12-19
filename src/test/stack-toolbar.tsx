import type { ReactNode } from "react";
import { Pressable, Text, View } from "react-native";

/**
 * Queryable stand-ins for expo-router's `Stack.Toolbar`, `Menu` and
 * `MenuAction`. The real ones pass their items to the native header, which
 * Jest can't render or query. These render the props the app controls: the
 * menu title as text, and each action as a radio button whose `checked` state
 * is `isOn` and whose label is its children.
 *
 * Swap them in with `jest.mock("expo-router", ...)` in suites that test the sort
 * menu, and `jest.unmock("@/components/list/toolbar")` to undo the global mock
 * in `setup.ts`.
 */
function MockToolbar({ children }: { children: ReactNode }) {
	return <View>{children}</View>;
}

function MockMenu({
	title,
	children,
}: {
	title?: string;
	children: ReactNode;
}) {
	return (
		<View>
			{title ? <Text>{title}</Text> : null}
			{children}
		</View>
	);
}

function MockMenuAction({
	children,
	isOn,
	onPress,
}: {
	children: ReactNode;
	isOn?: boolean;
	onPress?: () => void;
}) {
	return (
		<Pressable
			accessibilityRole="radio"
			accessibilityState={{ checked: Boolean(isOn) }}
			onPress={onPress}
		>
			<Text>{children}</Text>
		</Pressable>
	);
}

export const MockStackToolbar = Object.assign(MockToolbar, {
	Menu: MockMenu,
	MenuAction: MockMenuAction,
});
