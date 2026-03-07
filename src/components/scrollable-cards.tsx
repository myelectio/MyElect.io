import {
	IconCalendar,
	IconCircleXFilled,
	IconClock12,
	IconClockBolt,
	IconClockCheck,
	IconClockDown,
	IconTrendingDown,
	IconTrendingUp,
} from "@tabler/icons-react";

import { Badge } from "@/components/ui/badge";
import {
	Card,
	CardAction,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

export function ScrollableCards() {
	return (
		<div className="overflow-x-auto px-4 lg:px-6">
			<div className="flex gap-4 w-max">
				<a href="/statistic/studentCouncil">
					<Card className="@container/card min-w-[260px]">
						<CardHeader>
							<CardDescription>University</CardDescription>
							<CardAction>
								<Badge variant="outline">
									<IconClockCheck />
									Ongoing
								</Badge>
							</CardAction>
						</CardHeader>

						<CardHeader>
							<CardTitle className="text-xl font-semibold tabular-nums @[250px]/card:text-2xl">
								Student Council Election 2026
							</CardTitle>
						</CardHeader>

						<CardFooter className="flex-col items-start gap-1.5 text-sm">
							<div className="line-clamp-1 flex gap-2 font-medium">
								<IconCalendar className="size-4" /> 10 March 2026 - 15 May 2026
							</div>
							<div className="line-clamp-1 flex gap-2 font-medium">
								<IconClock12 className="size-4" /> Voting ends in 3 days
							</div>
						</CardFooter>
					</Card>
				</a>
				<Card className="@container/card min-w-[260px]">
					<CardHeader>
						<CardDescription>Faculty</CardDescription>
						<CardAction>
							<Badge variant="outline">
								<IconClockCheck />
								Upcoming
							</Badge>
						</CardAction>
					</CardHeader>

					<CardHeader>
						<CardTitle className="text-xl font-semibold tabular-nums @[250px]/card:text-2xl">
							Student Leader 2026
						</CardTitle>
					</CardHeader>

					<CardFooter className="flex-col items-start gap-1.5 text-sm">
						<div className="line-clamp-1 flex gap-2 font-medium">
							<IconCalendar className="size-4" /> 10 Aug 2026 - 15 Aug 2026
						</div>
						<div className="line-clamp-1 flex gap-2 font-medium">
							<IconClock12 className="size-4" /> Voting opens in 3 months
						</div>
					</CardFooter>
				</Card>
				<Card className="@container/card min-w-[260px]">
					<CardHeader>
						<CardDescription>Organisation</CardDescription>
						<CardAction>
							<Badge variant="outline">
								<IconClockCheck />
								Upcoming
							</Badge>
						</CardAction>
					</CardHeader>

					<CardHeader>
						<CardTitle className="text-xl font-semibold tabular-nums @[250px]/card:text-2xl">
							PPIA 2027 Exec Election
						</CardTitle>
					</CardHeader>

					<CardFooter className="flex-col items-start gap-1.5 text-sm">
						<div className="line-clamp-1 flex gap-2 font-medium">
							<IconCalendar className="size-4" /> 21 Sep 2025 - 23 Sep 2025
						</div>
						<div className="line-clamp-1 flex gap-2 font-medium">
							<IconClock12 className="size-4" /> Voting opens in 4 months
						</div>
					</CardFooter>
				</Card>
				<Card className="@container/card min-w-[260px]">
					<CardHeader>
						<CardDescription>University</CardDescription>
						<CardAction>
							<Badge variant="outline">
								<IconClockCheck />
								Closed
							</Badge>
						</CardAction>
					</CardHeader>

					<CardHeader>
						<CardTitle className="text-xl font-semibold tabular-nums @[250px]/card:text-2xl">
							MAC 2026 Exec Election
						</CardTitle>
					</CardHeader>

					<CardFooter className="flex-col items-start gap-1.5 text-sm">
						<div className="line-clamp-1 flex gap-2 font-medium">
							<IconCalendar className="size-4" /> 10 Nov 2025 - 15 Nov 2025
						</div>
						<div className="line-clamp-1 flex gap-2 font-medium">
							<IconClock12 className="size-4" /> Voting Closed
						</div>
					</CardFooter>
				</Card>
				<Card className="@container/card min-w-[260px]">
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
							PPIA 2026 Exec Election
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
				{/*  Card OG Template*/}
				{/* <Card className="@container/card min-w-[260px]">
					<CardHeader>
						<CardDescription>Growth Rate</CardDescription>
						<CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
							4.5%
						</CardTitle>
						<CardAction>
							<Badge variant="outline">
								<IconTrendingUp />
								+4.5%
							</Badge>
						</CardAction>
					</CardHeader>
					<CardFooter className="flex-col items-start gap-1.5 text-sm">
						<div className="line-clamp-1 flex gap-2 font-medium">
							Steady performance increase <IconTrendingUp className="size-4" />
						</div>
						<div className="text-muted-foreground">
							Meets growth projections
						</div>
					</CardFooter>
				</Card>
				<Card className="@container/card min-w-[260px]">
					<CardHeader>
						<CardDescription>Growth Rate</CardDescription>
						<CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
							4.5%
						</CardTitle>
						<CardAction>
							<Badge variant="outline">
								<IconTrendingUp />
								+4.5%
							</Badge>
						</CardAction>
					</CardHeader>
					<CardFooter className="flex-col items-start gap-1.5 text-sm">
						<div className="line-clamp-1 flex gap-2 font-medium">
							Steady performance increase <IconTrendingUp className="size-4" />
						</div>
						<div className="text-muted-foreground">
							Meets growth projections
						</div>
					</CardFooter>
				</Card> */}
			</div>
		</div>
	);
}
