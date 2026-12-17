import DateTimePicker from "@expo/ui/community/datetime-picker";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import { ScrollView, View } from "react-native";
import type { z } from "zod";
import BirdInput from "@/components/forms/inputs/bird";
import ThemedButton from "@/components/ui/themed-button";
import ThemedText from "@/components/ui/themed-text";
import ThemedTextInput from "@/components/ui/themed-text-input";
import birds from "@/constants/bird-search.json";
import { MESSAGES } from "@/constants/messages";
import { queryKeys } from "@/lib/query-keys";
import { createSighting } from "@/services/api/mutate";
import { SightingSchema } from "@/services/validation/sighting";
import { SIGHTING_SORT_COLUMN } from "@/test/fixtures";
import type { SightingFormInputs, SightingMutation } from "@/types/forms";
import { getOneYearAgo, getToday } from "@/utils/dates";

interface Props {
	userId: string;
}

export default function SightingForm({ userId }: Props) {
	const queryClient = useQueryClient();
	const router = useRouter();

	// use form
	const {
		control,
		handleSubmit,
		formState: { errors },
		reset,
		watch,
		setValue,
	} = useForm<z.infer<typeof SightingSchema>>({
		resolver: zodResolver(SightingSchema),
		defaultValues: { commonName: "", date: getToday(), notes: "" },
	});

	const currBirdName = watch("commonName").trim();

	function setBirdValue(birdName: string) {
		setValue("commonName", birdName);
	}

	const isValidBird = birds.find(
		({ commonName }) => commonName === currBirdName,
	);

	// use mutation
	const { error, isError, isPending, mutate } = useMutation({
		mutationFn: ({
			userId,
			formValues,
		}: {
			userId: string;
			formValues: SightingMutation;
		}) => createSighting({ userId, formValues }),
		onSuccess: async () => {
			await queryClient.invalidateQueries({
				queryKey: queryKeys.list({
					table: "sightings",
					userId,
					sort: SIGHTING_SORT_COLUMN,
				}),
			});
			router.push("/sightings");
		},
	});

	// submit form
	function onSubmit(formValues: SightingFormInputs) {
		if (!isValidBird) throw new Error(MESSAGES.sightings.errors.invalidBird);

		mutate({
			userId,
			formValues: {
				bird: isValidBird.id,
				date: formValues.date,
				notes: formValues.notes,
			},
		});

		reset();
	}

	return (
		<ScrollView
			automaticallyAdjustKeyboardInsets
			className="grow-0"
			keyboardShouldPersistTaps="handled"
		>
			{isError && <ThemedText>{error.message}</ThemedText>}

			<Controller
				control={control}
				render={({ field: { onChange, onBlur, value } }) => (
					<BirdInput
						onBlur={onBlur}
						onChange={onChange}
						currBirdName={currBirdName}
						value={value}
						disabled={isPending}
						errors={errors.commonName?.message}
						setBirdValue={setBirdValue}
						isValidBird={!!isValidBird}
					/>
				)}
				name="commonName"
			/>

			<Controller
				control={control}
				render={({ field: { onChange, value } }) => (
					<View>
						<ThemedText>{MESSAGES.common.fields.date}</ThemedText>
						<DateTimePicker
							disabled={isPending}
							display="default"
							maximumDate={getToday()}
							minimumDate={getOneYearAgo()}
							mode="date"
							onValueChange={(_, selectedDate) => {
								if (selectedDate) {
									onChange(selectedDate);
								}
							}}
							testID="sighting-date"
							value={value}
						/>
						{errors.date && <ThemedText>{errors.date.message}</ThemedText>}
					</View>
				)}
				name="date"
			/>

			<Controller
				control={control}
				render={({ field: { onChange, onBlur, value } }) => (
					<ThemedTextInput
						onBlur={onBlur}
						onChangeText={onChange}
						value={value ?? ""}
						disabled={isPending}
						label={MESSAGES.common.fields.notes}
						validationError={errors.notes?.message}
					/>
				)}
				name="notes"
			/>

			<ThemedButton
				disabled={isPending || !isValidBird}
				label={
					isPending
						? MESSAGES.common.actions.submitting
						: MESSAGES.common.actions.submit
				}
				onPress={handleSubmit(onSubmit)}
			/>
		</ScrollView>
	);
}
