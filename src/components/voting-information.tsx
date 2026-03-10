import { IconCalendar, IconClock12, IconClockCheck } from "@tabler/icons-react";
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

const data = {
	events: [
		{
			id: "12345",
			title: "Student Council Election 2026",
			description: "University",
			status: "Ongoing",
			startDate: "10 March 2026",
			endDate: "15 May 2026",
			votingEndsIn: "3 days",
		},
	],
};

export function VotingInfoCard() {
	return (
		<div className="p-4 lg:p-6">
			<div className="flex gap-4 w-max">
				<Card className="@container/card min-w-65">
					<CardHeader>
						<CardDescription>Organisation</CardDescription>
						<CardAction>
							<Badge variant="outline">
								<IconClockCheck />
								Closed
							</Badge>
						</CardAction>
					</CardHeader>

					<CardHeader>
						<CardTitle className="text-xl font-semibold tabular-nums @[250px]/card:text-2xl">
							Infoo
						</CardTitle>
					</CardHeader>

					<CardFooter className="flex-col items-start gap-1.5 text-sm">
						<div className="line-clamp-1 flex gap-2 font-medium">
							<IconCalendar className="size-4" /> 8 Sep 2025 - 10 Sep 2025
						</div>
						<div className="line-clamp-1 flex gap-2 font-medium">
							<IconClock12 className="size-4" /> Voting Closed
						</div>
					</CardFooter>
				</Card>
			</div>
		</div>
	);
}
