import { useState } from "react";
import List from "@/components/list/list";
import Toolbar from "@/components/list/toolbar";
import ThemedSafeView from "@/components/ui/themed-safe-view";
import ThemedText from "@/components/ui/themed-text";
import type { SortableTableColumn } from "@/constants/db";
import { MESSAGES } from "@/constants/messages";
import { TABLES } from "@/constants/tables";

export default function BirdFamiliesScreen() {
	const sortColumns = TABLES["birdFamilies"].sortColumns;
	const [sort, setSort] = useState<SortableTableColumn>(sortColumns[0]);

	return (
		<ThemedSafeView>
			<Toolbar sortColumns={sortColumns} sort={sort} setSort={setSort} />
			<ThemedText variant="heading">
				{MESSAGES.birdFamilies.titles.index}
			</ThemedText>
			<List table="birdFamilies" sort={sort} />
		</ThemedSafeView>
	);
}
