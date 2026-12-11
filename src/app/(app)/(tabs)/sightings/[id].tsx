import { useLocalSearchParams } from "expo-router";
import Details from "@/components/details/details";
import NotFound from "@/components/details/not-found";
import ThemedSafeView from "@/components/ui/themed-safe-view";
import { useUser } from "@/hooks/use-user";
import { validateRouteParams } from "@/lib/validate-route-param";
import type { TableName } from "@/types/db";

export default function SightingDetailsScreen() {
	const user = useUser();
	const { id } = useLocalSearchParams();

	const table: TableName = "sightings";

	const validatedId = validateRouteParams({ id, table });

	return (
		<ThemedSafeView>
			{validatedId ? (
				<Details table={table} userId={user.$id} rowId={validatedId} />
			) : (
				<NotFound />
			)}
		</ThemedSafeView>
	);
}
