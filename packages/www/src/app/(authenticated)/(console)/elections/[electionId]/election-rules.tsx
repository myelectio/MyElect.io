import { IconAlertTriangle } from "@tabler/icons-react";
import { Item, ItemContent, ItemMedia, ItemTitle } from "@/components/ui/item";

export function ElectionRules() {
	return (
		<div className="flex flex-col gap-4">
			<h3 className="text-xl font-semibold tracking-tight">Election Rules</h3>
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
				<Item variant="outline" size="sm">
					<ItemMedia variant="icon">
						<IconAlertTriangle />
					</ItemMedia>
					<ItemContent>
						<ItemTitle>You may submit only one ballot.</ItemTitle>
					</ItemContent>
				</Item>
				<Item variant="outline" size="sm">
					<ItemMedia variant="icon">
						<IconAlertTriangle />
					</ItemMedia>
					<ItemContent>
						<ItemTitle>
							Once submitted, ballots are final and cannot be changed or
							withdrawn.
						</ItemTitle>
					</ItemContent>
				</Item>
			</div>
		</div>
	);
}
