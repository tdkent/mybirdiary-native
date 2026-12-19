import { Platform } from "expo";
import { Stack } from "expo-router";
import type { Dispatch, SetStateAction } from "react";
import type { SortableTableColumn } from "@/constants/db";
import { MESSAGES } from "@/constants/messages";

interface Props {
	sortColumns: SortableTableColumn[];
	sort: SortableTableColumn;
	setSort: Dispatch<SetStateAction<SortableTableColumn>>;
}

export default function Toolbar({ sortColumns, sort, setSort }: Props) {
	return (
		<Stack.Toolbar placement="right">
			<Stack.Toolbar.Menu
				icon={
					Platform.OS === "ios"
						? "arrow.up.arrow.down"
						: require("@/assets/icons/sort.png")
				}
				title={MESSAGES.common.sort.title}
			>
				{sortColumns.map((item) => {
					return (
						<Stack.Toolbar.MenuAction
							key={item.id}
							onPress={() => setSort(item)}
							isOn={sort.id === item.id}
						>
							{item.label}
						</Stack.Toolbar.MenuAction>
					);
				})}
			</Stack.Toolbar.Menu>
		</Stack.Toolbar>
	);
}
