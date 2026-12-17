import { FlashList } from "@shopify/flash-list";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useRef } from "react";
import { View } from "react-native";
import ListItem from "@/components/list/list-item";
import ThemedButton from "@/components/ui/themed-button";
import ThemedText from "@/components/ui/themed-text";
import type { SortableTableColumn } from "@/constants/db";
import { MESSAGES } from "@/constants/messages";
import { queryKeys } from "@/lib/query-keys";
import { getListData } from "@/services/api/list";
import type { TableName } from "@/types/db";

// TODO: force userid with 'sightings' table

/** Renders list screen FlatList component. */
export default function List<T extends TableName>({
	table,
	userId,
	sort,
}: {
	table: T;
	userId?: string;
	sort: SortableTableColumn;
}) {
	// useQuery
	const {
		data,
		error,
		fetchNextPage,
		hasNextPage,
		isError,
		isFetchNextPageError,
		isFetchingNextPage,
		isPending,
	} = useInfiniteQuery({
		queryKey: queryKeys.list({ table, userId, sort }),
		queryFn: ({ pageParam }) => getListData({ table, pageParam, sort }),
		initialPageParam: null as string | null,
		getNextPageParam: ({ lastId }) => lastId,
	});

	// FlashList
	const rows = useMemo(() => {
		return data?.pages.flatMap(({ result }) => result.rows);
	}, [data]);

	// FlashList doesn't fire onEndReached again for an end it already reported,
	// so an end reached during a fetch is queued and fetched once it settles.
	const endReachedWhileFetching = useRef(false);

	useEffect(() => {
		if (isFetchingNextPage || !endReachedWhileFetching.current) return;
		endReachedWhileFetching.current = false;
		if (hasNextPage && !isFetchNextPageError) fetchNextPage();
	}, [isFetchingNextPage, hasNextPage, isFetchNextPageError, fetchNextPage]);

	const handleEndReached = () => {
		if (!hasNextPage) return;
		if (isFetchingNextPage) {
			endReachedWhileFetching.current = true;
			return;
		}
		fetchNextPage();
	};

	if (isPending) {
		return <ThemedText>{MESSAGES.common.loading}</ThemedText>;
	}

	// A failed next page keeps the loaded rows; the footer shows that error.
	if (isError && !data) {
		return <ThemedText>{error.message}</ThemedText>;
	}

	if (rows && !rows.length) {
		return (
			<ThemedText>
				{table === "sightings"
					? MESSAGES.sightings.empty.list
					: MESSAGES.common.empty.list}
			</ThemedText>
		);
	}

	return (
		<View style={{ flex: 1, alignSelf: "stretch" }}>
			<FlashList
				data={rows}
				keyExtractor={(row) => row.$id}
				renderItem={({ item }) => <ListItem row={item} table={table} />}
				onEndReachedThreshold={0.2}
				onEndReached={handleEndReached}
				ListFooterComponent={
					isFetchingNextPage ? (
						<ThemedText>{MESSAGES.common.loading}</ThemedText>
					) : isFetchNextPageError ? (
						<View>
							<ThemedText>{error?.message}</ThemedText>
							<ThemedButton
								label={MESSAGES.common.actions.retry}
								onPress={() => fetchNextPage()}
							/>
						</View>
					) : null
				}
			/>
		</View>
	);
}
