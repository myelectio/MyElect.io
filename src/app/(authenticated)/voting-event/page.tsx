import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

type Event = {
	title: string;
	date: string;
	location: string;
};

const ongoingEvents: Event[] = [
	{
		title: "PPIA Election 2026",
		date: "10 Mar 2026",
		location: "Monash Clayton",
	},
];

const upcomingEvents: Event[] = [
	{
		title: "Indonesian Cultural Night",
		date: "25 Mar 2026",
		location: "Campus Centre",
	},
	{
		title: "Tech Career Workshop",
		date: "2 Apr 2026",
		location: "Learning Building",
	},
];

const endedEvents: Event[] = [
	{ title: "Orientation Meetup", date: "1 Mar 2026", location: "Monash Lawn" },
	{ title: "Coding Bootcamp", date: "20 Feb 2026", location: "Online" },
];

function EventSection({ title, events }: { title: string; events: Event[] }) {
	return (
		<div className="px-4 lg:px-6">
			<h2 className="text-xl font-bold mb-4">{title}</h2>

			<div className="grid gap-4">
				{events.map((event, index) => (
					<div key={1} className="border rounded-xl p-4 shadow-sm bg-white">
						<div className="font-semibold text-lg">{event.title}</div>
						<div className="text-sm text-gray-500">{event.date}</div>
						<div className="text-sm text-gray-500">{event.location}</div>
					</div>
				))}
			</div>
		</div>
	);
}

export default function EventsPage() {
	return (
		<SidebarProvider
			style={
				{
					"--sidebar-width": "calc(var(--spacing) * 72)",
					"--header-height": "calc(var(--spacing) * 12)",
				} as React.CSSProperties
			}
		>
			<AppSidebar variant="inset" />

			<SidebarInset>
				<SiteHeader />

				<div className="flex flex-1 flex-col gap-6 py-6">
					<EventSection title="🔥 Currently Ongoing" events={ongoingEvents} />

					<EventSection title="📅 Upcoming Events" events={upcomingEvents} />

					<EventSection title="✅ Ended Events" events={endedEvents} />
				</div>
			</SidebarInset>
		</SidebarProvider>
	);
}
