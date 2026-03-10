import { AddEventCards } from "@/components/manage-event-card";
import { HistoryPage } from "@/components/history-page";

export default function Page() {
	return (
		<>
			<h1 className="text-3xl font-bold px-6 lg:px-8"> All Events</h1>
			<p className="text-muted-foreground px-6 lg:px-8">
				Look back at your past voting events.
			</p>
			<HistoryPage />
		</>
	);
}
