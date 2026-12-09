import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { FlatList } from "react-native";
import ListItem from "@/components/list/list-item";
import ThemedText from "@/components/ui/themed-text";
import { MESSAGES } from "@/constants/messages";
import { queryKeys } from "@/lib/query-keys";
import { getListData } from "@/services/api/list";
import type { TableName } from "@/types/db";

// TODO: force userid with 'sightings' table

/** Renders list screen FlatList component. */
export default function List<T extends TableName>({
	table,
	userId,
}: {
	table: T;
	userId?: string;
}) {
	const { data, error, isError, isPending } = useQuery({
		queryKey: queryKeys.list({ table, userId }),
		queryFn: () => getListData(table),
		placeholderData: keepPreviousData,
	});

	if (isPending) {
		return <ThemedText>{MESSAGES.common.loading}</ThemedText>;
	}

	if (isError) {
		return <ThemedText>{error.message}</ThemedText>;
	}

	const { rows } = data;

	if (!rows.length) {
		return (
			<ThemedText>
				{table === "sightings"
					? MESSAGES.sightings.empty.list
					: MESSAGES.common.empty.list}
			</ThemedText>
		);
	}

	return (
		<FlatList
			data={rows}
			initialNumToRender={10}
			keyExtractor={(row) => row.$id}
			renderItem={({ item }) => <ListItem row={item} table={table} />}
		/>
	);
}
