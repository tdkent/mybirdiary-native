import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { View } from "react-native";
import type z from "zod";
import ThemedButton from "@/components/ui/themed-button";
import ThemedText from "@/components/ui/themed-text";
import ThemedTextInput from "@/components/ui/themed-text-input";
import { useAuth } from "@/hooks/use-auth";
import { AuthSchema } from "@/services/validation/auth";
import type { UserAuthInputs } from "@/types/forms";

interface Props {
	isLogin?: boolean;
}

/** Form to authenticate user. */
export default function AuthForm({ isLogin }: Props) {
	const { authError, isLoading, login, register, setAuthError } = useAuth();

	useEffect(() => {
		setAuthError(null);
	}, [setAuthError]);

	const {
		control,
		handleSubmit,
		formState: { errors },
	} = useForm<z.infer<typeof AuthSchema>>({
		resolver: zodResolver(AuthSchema),
		defaultValues: { email: "", password: "" },
	});

	function onSubmit(values: UserAuthInputs) {
		if (isLogin) {
			login(values);
		} else {
			register(values);
		}
	}

	return (
		<View>
			{authError && <ThemedText testId="auth-error">{authError}</ThemedText>}
			<Controller
				control={control}
				render={({ field: { onChange, onBlur, value } }) => (
					<ThemedTextInput
						onBlur={onBlur}
						onChangeText={onChange}
						value={value}
						disabled={isLoading}
						keyboardType="email-address"
						label="email"
						testId="email-validation-alert"
						validationError={errors.email?.message}
					/>
				)}
				name="email"
			/>

			<Controller
				control={control}
				render={({ field: { onChange, onBlur, value } }) => (
					<ThemedTextInput
						onBlur={onBlur}
						onChangeText={onChange}
						value={value}
						disabled={isLoading}
						label="password"
						secure
						testId="password-validation-alert"
						validationError={errors.password?.message}
					/>
				)}
				name="password"
			/>

			<ThemedButton
				isLoading={isLoading}
				label={isLoading ? `Submitting...` : `Submit`}
				onPress={handleSubmit(onSubmit)}
			/>
		</View>
	);
}
