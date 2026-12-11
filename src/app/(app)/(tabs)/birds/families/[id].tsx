import { useLocalSearchParams } from "expo-router";
import Details from "@/components/details/details";
import NotFound from "@/components/details/not-found";
import ThemedSafeView from "@/components/ui/themed-safe-view";
import { validateRouteParams } from "@/lib/validate-route-param";
import type { TableName } from "@/types/db";

export default function BirdFamilyDetailsScreen() {
	const { id } = useLocalSearchParams();

	const table: TableName = "birdFamilies";

	const validatedId = validateRouteParams({ id, table });

	return (
		<ThemedSafeView>
			{validatedId ? (
				<Details table={table} rowId={validatedId} />
			) : (
				<NotFound />
			)}
		</ThemedSafeView>
	);
}
