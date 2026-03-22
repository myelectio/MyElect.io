import { AddEventCards } from "@/components/add-event-button";
import { ManageEventCards } from "@/components/manage-event-card";

export default function Page() {
	return (
		<>
			<div className="flex items-center justify-between my-6 border-t p-6 lg:p-8">
				<div>
					<h1 className="text-3xl font-bold lg:px-6">All Events</h1>
					<p className="text-muted-foreground px-4 lg:px-6 py-2">
						Manage and create voting events for your organisation.
					</p>
				</div>

				<AddEventCards />
			</div>

			{/* ONGOING EVENTS */}
			<section className="px-6 lg:px-8 mb-10">
				<h2 className="text-xl font-semibold mb-4">Ongoing Events</h2>
				<ManageEventCards status="Ongoing" />
			</section>

			{/* UPCOMING EVENTS */}
			<section className="px-6 lg:px-8 mb-10">
				<h2 className="text-xl font-semibold mb-4">Upcoming Events</h2>
				<ManageEventCards status="Upcoming" />
			</section>

			{/* PAST EVENTS */}
			<section className="px-6 lg:px-8 mb-10">
				<h2 className="text-xl font-semibold mb-4">Past Events</h2>
				<ManageEventCards status="Closed" />
			</section>
		</>
	);
}
