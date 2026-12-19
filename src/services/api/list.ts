import { Query } from "react-native-appwrite";
import { CONFIG } from "@/constants/config";
import type { SortableTableColumn } from "@/constants/db";
import { TABLES } from "@/constants/tables";
import { UI } from "@/constants/ui";
import { tablesDB } from "@/lib/appwrite";
import { getErrorMessage } from "@/services/errors/get-error-message";
import type { RowFor, TableName } from "@/types/db";

/** Get list items. */
export async function getListData<T extends TableName>({
	table,
	pageParam,
	sort,
}: {
	table: T;
	pageParam: string | null;
	sort: SortableTableColumn;
}) {
	const { tableId, listSelect } = TABLES[table];

	const sortOrder = getSortOrder(table, sort);

	const queries = [
		Query.select(listSelect),
		Query.limit(UI.list.limit),
		...sortOrder,
	];

	try {
		const result = await tablesDB.listRows<RowFor[T]>({
			databaseId: CONFIG.DATABASE_ID,
			tableId,
			queries: pageParam ? [...queries, Query.cursorAfter(pageParam)] : queries,
		});

		// A short page means there's nothing after it; null stops paging.
		const lastId =
			result.rows.length === UI.list.limit
				? result.rows[result.rows.length - 1].$id
				: null;

		return { result, lastId };
	} catch (e) {
		throw new Error(getErrorMessage(e));
	}
}

function getSortOrder(table: TableName, sort: SortableTableColumn) {
	const sortQuery: string[] = [];

	sort.order === "asc"
		? sortQuery.push(Query.orderAsc(sort.col))
		: sortQuery.push(Query.orderDesc(sort.col));

	if (table === "sightings") {
		sortQuery.push(Query.orderDesc("$id"));
	}

	return sortQuery;
}
