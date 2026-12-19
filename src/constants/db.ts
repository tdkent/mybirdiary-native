import { MESSAGES } from "@/constants/messages";

/** Display and query sortable table columns. */
export const SORTABLE_TABLE_COLUMNS = {
	commonName: {
		asc: {
			id: 1,
			label: MESSAGES.common.sort.commonNameAsc,
			col: "commonName",
			order: "asc",
		},
		desc: {
			id: 2,
			label: MESSAGES.common.sort.commonNameDesc,
			col: "commonName",
			order: "desc",
		},
	},
	searchName: {
		asc: {
			id: 3,
			label: MESSAGES.common.sort.commonNameAsc,
			col: "searchName",
			order: "asc",
		},
		desc: {
			id: 4,
			label: MESSAGES.common.sort.commonNameDesc,
			col: "searchName",
			order: "desc",
		},
	},
	scientificName: {
		asc: {
			id: 5,
			label: MESSAGES.common.sort.scientificNameAsc,
			col: "scientificName",
			order: "asc",
		},
		desc: {
			id: 6,
			label: MESSAGES.common.sort.scientificNameDesc,
			col: "scientificName",
			order: "desc",
		},
	},
	date: {
		asc: {
			id: 7,
			label: MESSAGES.common.sort.sightingDateAsc,
			col: "date",
			order: "asc",
		},
		desc: {
			id: 8,
			label: MESSAGES.common.sort.sightingDateDesc,
			col: "date",
			order: "desc",
		},
	},
} as const satisfies Record<
	SortableColumnName,
	Record<SortOrder, SortableTableColumn>
>;

type SortableColumnName =
	| "commonName"
	| "searchName"
	| "scientificName"
	| "date";

type SortOrder = "asc" | "desc";

export interface SortableTableColumn {
	id: number;
	label: string;
	col: SortableColumnName;
	order: SortOrder;
}
