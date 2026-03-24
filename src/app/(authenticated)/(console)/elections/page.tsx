import { ElectionCards } from "@/app/(authenticated)/(console)/elections/election-cards";

export default function ElectionsPage() {
	return (
		<div className="flex flex-col gap-y-8">
			<div>
				<h2 className="text-3xl font-semibold tracking-tight mb-2">
					All Elections
				</h2>
				<p className="text-sm text-muted-foreground">
					See all ongoing, past, and upcoming elections.
				</p>
			</div>
			<ElectionCards />
		</div>
	);
}
