import { IconPlus } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";

export function AddEventCards() {
	return (
		<div>
			<div className="flex flex-wrap items-center gap-2 md:flex-row">
				<a href="/dashboard/elections/new">
					<Button variant="outline">
						<IconPlus className="size-4" />
						New Event
					</Button>
				</a>
			</div>
		</div>
	);
}
