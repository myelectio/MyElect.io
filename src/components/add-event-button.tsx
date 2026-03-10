import { Button } from "@/components/ui/button";
import { IconPlus } from "@tabler/icons-react";
import { ArrowUpIcon, Link } from "lucide-react";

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
