import { IconCalendar, IconClock12, IconClockCheck } from "@tabler/icons-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
	Card,
	CardAction,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import {
	HoverCard,
	HoverCardContent,
	HoverCardTrigger,
} from "@/components/ui/hover-card";

const data = {
	events: [
		{
			id: "1",
			title: "Student Council Election 2026",
			level: "University",
			status: "Ongoing",
			startDate: "10 March 2026",
			endDate: "15 May 2026",
			votingEndsIn: "3 days",
			description:
				"University-wide election for student council representatives.",
		},
		{
			id: "2",
			title: "Student Leader 2026",
			level: "Faculty - FIT",
			status: "Ongoing",
			startDate: "10 Aug 2026",
			endDate: "15 Aug 2026",
			votingEndsIn: "3 months",
			description:
				"Faculty-specific election for student leader positions within the faculty.",
		},
		{
			id: "3",
			title: "PPIA 2027 Exec Election",
			level: "Organisation - PPIA",
			status: "Closed",
			startDate: "21 Sep 2025",
			endDate: "23 Sep 2025",
			votingEndsIn: "4 months",
			description:
				"Election for executive positions within the PPIA student organisation.",
		},
		{
			id: "4",
			title: "MAC 2026 Exec Election",
			level: "University - Monash University",
			status: "Upcoming",
			startDate: "10 Nov 2025",
			endDate: "15 Nov 2025",
			votingEndsIn: "Closed",
			description:
				"Election for executive positions within the Monash Arts Club student organisation.",
		},
		{
			id: "5",
			title: "MSSA 2026 Exec Election",
			level: "University",
			status: "Upcoming",
			startDate: "1 Dec 2025",
			endDate: "30 Dec 2025",
			votingEndsIn: "1 month",
		},
	],
};

export function OrganisationPage() {
	return (
		<div className="px-6 lg:px-8">
			<div className="gap-4">
				<div className="my-6 py-6 ">
					<h1 className="text-3xl font-bold p-3"> Ongoing Events</h1>
					{data.events.map((event) => {
						if (
							event.status === "Ongoing" &&
							event.level === "Organisation - PPIA"
						) {
							return (
								<Link key={event.id} href={`/dashboard/elections/${event.id}`}>
									<Card className="@container/card min-w-65">
										<CardHeader>
											<CardDescription>{event.level}</CardDescription>

											<CardAction>
												<Badge variant="outline">
													<IconClockCheck />
													{event.status}
												</Badge>
											</CardAction>
										</CardHeader>

										<HoverCard>
											<HoverCardTrigger
												delay={10}
												closeDelay={100}
												render={<CardTitle />}
												className="text-xl font-semibold tabular-nums @[250px]/card:text-2xl px-6 lg:px-8"
											>
												{event.title}
											</HoverCardTrigger>

											<HoverCardContent className="flex w-64 flex-col gap-0.5 p-3 lg:p-5">
												<div className="mt-1 text-xs text-muted-foreground">
													{event.description}
												</div>
											</HoverCardContent>
										</HoverCard>

										<CardFooter className="flex-col items-start gap-1.5 text-sm">
											<div className="line-clamp-1 flex gap-2 font-medium">
												<IconCalendar className="size-4" />
												{event.startDate} - {event.endDate}
											</div>

											<div className="line-clamp-1 flex gap-2 font-medium">
												<IconClock12 className="size-4" />
												{event.votingEndsIn}
											</div>
										</CardFooter>
									</Card>
								</Link>
							);
						}
						return null;
					})}
				</div>

				<div className="my-6 py-6 ">
					<h1 className="text-3xl font-bold p-3"> Upcoming Events</h1>
					{data.events.map((event) => {
						if (
							event.status === "Upcoming" &&
							event.level === "Organisation - PPIA"
						) {
							return (
								<Link key={event.id} href={`/dashboard/elections/${event.id}`}>
									<Card className="@container/card min-w-65">
										<CardHeader>
											<CardDescription>{event.level}</CardDescription>

											<CardAction>
												<Badge variant="outline">
													<IconClockCheck />
													{event.status}
												</Badge>
											</CardAction>
										</CardHeader>

										<HoverCard>
											<HoverCardTrigger
												delay={10}
												closeDelay={100}
												render={<CardTitle />}
												className="text-xl font-semibold tabular-nums @[250px]/card:text-2xl px-6 lg:px-8"
											>
												{event.title}
											</HoverCardTrigger>

											<HoverCardContent className="flex w-64 flex-col gap-0.5 p-3 lg:p-5">
												<div className="mt-1 text-xs text-muted-foreground">
													{event.description}
												</div>
											</HoverCardContent>
										</HoverCard>

										<CardFooter className="flex-col items-start gap-1.5 text-sm">
											<div className="line-clamp-1 flex gap-2 font-medium">
												<IconCalendar className="size-4" />
												{event.startDate} - {event.endDate}
											</div>

											<div className="line-clamp-1 flex gap-2 font-medium">
												<IconClock12 className="size-4" />
												{event.votingEndsIn}
											</div>
										</CardFooter>
									</Card>
								</Link>
							);
						}
						return null;
					})}
				</div>

				<div className="my-6 py-6">
					<h1 className="text-3xl font-bold p-3"> Past Events</h1>
					{data.events.map((event) => {
						if (
							event.status === "Closed" &&
							event.level === "Organisation - PPIA"
						) {
							return (
								<Link key={event.id} href={`/dashboard/elections/${event.id}`}>
									<Card className="@container/card min-w-65">
										<CardHeader>
											<CardDescription>{event.level}</CardDescription>

											<CardAction>
												<Badge variant="outline">
													<IconClockCheck />
													{event.status}
												</Badge>
											</CardAction>
										</CardHeader>

										<HoverCard>
											<HoverCardTrigger
												delay={10}
												closeDelay={100}
												render={<CardTitle />}
												className="text-xl font-semibold tabular-nums @[250px]/card:text-2xl px-6 lg:px-8"
											>
												{event.title}
											</HoverCardTrigger>

											<HoverCardContent className="flex w-64 flex-col gap-0.5 p-3 lg:p-5">
												<div className="mt-1 text-xs text-muted-foreground">
													{event.description}
												</div>
											</HoverCardContent>
										</HoverCard>

										<CardFooter className="flex-col items-start gap-1.5 text-sm">
											<div className="line-clamp-1 flex gap-2 font-medium">
												<IconCalendar className="size-4" />
												{event.startDate} - {event.endDate}
											</div>

											<div className="line-clamp-1 flex gap-2 font-medium">
												<IconClock12 className="size-4" />
												{event.votingEndsIn}
											</div>
										</CardFooter>
									</Card>
								</Link>
							);
						}
						return null;
					})}
				</div>
			</div>
		</div>
	);
}
