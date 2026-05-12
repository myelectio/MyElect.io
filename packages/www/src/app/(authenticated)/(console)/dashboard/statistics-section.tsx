import type { Club, Election } from "@myelect.io/client";
import {
	IconBuildingCommunity,
	IconChartBar,
	IconClock,
	IconUsers,
} from "@tabler/icons-react";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
} from "@/components/ui/card";
import { getElectionStatus } from "@/lib/elections";

export default function StatisticsSection({
	clubs,
	elections,
}: {
	clubs: Club[];
	elections: Election[];
}) {
	const stats = [
		{
			label: "Managed Clubs",
			value: clubs.length,
			icon: IconBuildingCommunity,
			color: "text-blue-500",
		},
		{
			label: "Ongoing Elections",
			value: elections.filter((e) => getElectionStatus(e) === "ACTIVE").length,
			icon: IconChartBar,
			color: "text-green-500",
		},
		{
			label: "Upcoming Elections",
			value: elections.filter((e) => getElectionStatus(e) === "PENDING").length,
			icon: IconClock,
			color: "text-yellow-500",
		},
		{
			label: "Total Elections",
			value: elections.length,
			icon: IconUsers,
			color: "text-purple-500",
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
