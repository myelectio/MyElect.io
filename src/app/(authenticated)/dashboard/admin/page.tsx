import { AddEventCards } from "@/components/add-event";

export default function Page() {
	return (
		<>
			<h1 className="text-3xl font-bold px-6 lg:px-8">Voting Events</h1>
			<p className="text-muted-foreground px-6 lg:px-8">
				Manage and create voting events for your organisation.
			</p>
			<AddEventCards />
		</>
	);
}
