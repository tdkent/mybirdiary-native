import { Platform } from "expo";
import { Stack } from "expo-router";
import type { Dispatch, SetStateAction } from "react";
import type { SortableTableColumn } from "@/constants/db";

interface Props {
	sortColumns: SortableTableColumn[];
	setSort: Dispatch<SetStateAction<SortableTableColumn>>;
}

export default function Toolbar({ sortColumns, setSort }: Props) {
	return (
		<Stack.Toolbar placement="right">
			<Stack.Toolbar.Menu
				icon={
					Platform.OS === "ios"
						? "arrow.up.arrow.down"
						: require("@/assets/icons/sort.png")
				}
				title="Sort By:"
			>
				{sortColumns.map((item) => {
					return (
						<Stack.Toolbar.MenuAction
							key={item.id}
							onPress={() => setSort(item)}
						>
							{item.label}
						</Stack.Toolbar.MenuAction>
					);
				})}
			</Stack.Toolbar.Menu>
		</Stack.Toolbar>
	);
}
