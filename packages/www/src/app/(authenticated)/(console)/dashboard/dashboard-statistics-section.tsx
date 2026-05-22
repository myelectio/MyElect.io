import type { Club, Election } from "@myelect.io/client";
import {
	IconBuildingCommunity,
	IconClock12,
	IconClockCheck,
	IconFileCheck,
} from "@tabler/icons-react";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
} from "@/components/ui/card";

export default function DashboardStatisticsSection({
	clubs,
	elections,
}: {
	clubs: Club[];
	elections: Omit<Election, "canCastVote">[];
}) {
	const stats = [
		{
			label: "Managed clubs",
			value: clubs.length,
			icon: IconBuildingCommunity,
			color: "text-grey-500",
		},
		{
			label: "Ongoing elections",
			value: elections.filter((e) => e.status === "ACTIVE").length,
			icon: IconClockCheck,
			color: "text-grey-500",
		},
		{
			label: "Upcoming elections",
			value: elections.filter((e) => e.status === "PENDING").length,
			icon: IconClock12,
			color: "text-grey-500",
		},
		{
			label: "Total elections",
			value: elections.length,
			icon: IconFileCheck,
			color: "text-grey-500",
		},
	];

	return (
		<div>
			<div className="mb-4">
				<h3 className="text-2xl font-semibold tracking-tight mb-2">
					Statistics
				</h3>
				<p className="text-sm text-muted-foreground">
					Statistics of all clubs and elections you manage.
				</p>
			</div>
			<div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
				{stats.map((stat) => (
					<Card key={stat.label}>
						<CardHeader className="flex flex-row items-center justify-between">
							<CardDescription>{stat.label}</CardDescription>
							<stat.icon className={`size-5 ${stat.color}`} />
						</CardHeader>
						<CardContent>
							<p className="text-3xl font-bold">{stat.value}</p>
						</CardContent>
					</Card>
				))}
			</div>
		</div>
	);
}
