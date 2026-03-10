import { IconTrendingUp, IconClock, IconCheck } from "@tabler/icons-react";

import { Badge } from "@/components/ui/badge";
import {
	Card,
	CardAction,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

import Link from "next/link";

export function ManageEventCards({
	status,
}: {
	status: "Ongoing" | "Upcoming" | "Closed";
}) {
	const config = {
		Ongoing: {
			icon: <IconClock className="size-4" />,
			badge: "default",
			label: "Ongoing",
			footer: "Voting currently in progress",
			link: "/dashboard/elections/monitor",
		},
		Upcoming: {
			icon: <IconClock className="size-4" />,
			badge: "secondary",
			label: "Upcoming",
			footer: "Prepare candidates and voting rules",
			link: "/dashboard/elections/edit",
		},
		Closed: {
			icon: <IconCheck className="size-4" />,
			badge: "outline",
			label: "Closed",
			footer: "Voting finished. View results.",
			link: "/dashboard/elections/results",
		},
	}[status];

	return (
		<div className="gap-4 px-4">
			<Link href={config.link}>
				<Card className="@container/card hover:bg-muted/40 transition cursor-pointer">
					<CardHeader>
						<CardDescription>PPIA Monash University</CardDescription>

						<CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
							PPIA 2026 Election
						</CardTitle>

						<CardAction>
							<Badge variant={config.badge as any}>
								{config.icon}
								{config.label}
							</Badge>
						</CardAction>
					</CardHeader>

					<CardFooter className="flex-col items-start gap-1.5 text-sm">
						<div className="line-clamp-1 flex gap-2 font-medium">
							{config.icon}
							{config.footer}
						</div>

						<div className="text-muted-foreground">
							Manage this election event
						</div>
					</CardFooter>
				</Card>
			</Link>
		</div>
	);
}
