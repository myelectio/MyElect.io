import { ElectionsList } from "@/components/elections-list";

export default function ElectionsPage() {
	return (
		<>
			<h2 className="text-2xl font-bold">All Elections</h2>
			<p className="text-muted-foreground">
				Look back at your past voting events.
			</p>
			<ElectionsList />
		</>
	);
}
