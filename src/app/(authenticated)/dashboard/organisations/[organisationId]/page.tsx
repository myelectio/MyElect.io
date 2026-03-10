import { AddEventCards } from "@/components/add-event";
import { HistoryPage } from "@/components/history-page";
import { OrganisationPage } from "@/components/organisation-page";

export default function Page() {
	return (
		<>
			<h1 className="text-3xl font-bold px-6 lg:px-8"> Voting Events</h1>
			<p className="text-muted-foreground px-6 lg:px-8">
				See all the voting events you have participated in, including ongoing
				and past events.
			</p>
			<OrganisationPage />
		</>
	);
}
