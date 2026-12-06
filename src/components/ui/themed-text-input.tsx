import type { Noop } from "react-hook-form";
import {
	type KeyboardTypeOptions,
	TextInput,
	type TextInputProps,
	View,
} from "react-native";
import ThemedText from "@/components/ui/themed-text";

interface Props extends TextInputProps {
	onBlur: Noop;
	onChangeText: (text: string) => unknown;
	value: string;
	disabled: boolean;
	keyboardType?: KeyboardTypeOptions;
	label: string;
	secure?: boolean;
	testId?: string;
	validationError: string | undefined;
}

export default function ThemedTextInput({
	onBlur,
	onChangeText,
	value,
	disabled,
	keyboardType,
	label,
	secure,
	testId,
	validationError,
}: Props) {
	return (
		<View>
			<ThemedText>{label}</ThemedText>
			<TextInput
				accessibilityLabel={label}
				className="p-4 border w-80 text-foreground border-border"
				editable={!disabled}
				keyboardType={keyboardType}
				onBlur={onBlur}
				onChangeText={onChangeText}
				secureTextEntry={secure}
				value={value}
			/>
			{validationError && (
				<ThemedText testId={testId}>{validationError}</ThemedText>
			)}
		</View>
	);
}
