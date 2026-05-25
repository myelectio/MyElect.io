"use client";

import type { ElectionTimelineStatistics } from "@myelect.io/client";
import {
	Bar,
	CartesianGrid,
	ComposedChart,
	Line,
	XAxis,
	YAxis,
} from "recharts";
import {
	type ChartConfig,
	ChartContainer,
	ChartLegend,
	ChartLegendContent,
	ChartTooltip,
	ChartTooltipContent,
} from "@/components/ui/chart";

const dateFormatter = new Intl.DateTimeFormat("en-AU", {
	day: "numeric",
	month: "short",
});

const chartConfig = {
	votes: {
		label: "Votes per day",
		color: "#f59e0b",
	},
	cumulativeVotes: {
		label: "Cumulative votes",
		color: "#059669",
	},
} satisfies ChartConfig;

function formatDate(value: string | number) {
	const date = new Date(value);

	if (Number.isNaN(date.getTime())) {
		return String(value);
	}

	return dateFormatter.format(date);
}

export function VotingTimelineChart({
	timeline,
}: {
	timeline: ElectionTimelineStatistics;
}) {
	let running = 0;
	const data = timeline.map((point) => {
		running += point.votes;
		return { ...point, cumulativeVotes: running };
	});
	return (
		<ChartContainer config={chartConfig} className="aspect-auto h-70 w-full">
			<ComposedChart
				accessibilityLayer
				data={data}
				margin={{ left: 0, right: 12 }}
			>
				<CartesianGrid vertical={false} />
				<XAxis
					dataKey="date"
					tickLine={false}
					axisLine={false}
					tickMargin={8}
					tickFormatter={formatDate}
				/>
				<YAxis tickLine={false} axisLine={false} />
				<ChartTooltip
					content={
						<ChartTooltipContent
							labelFormatter={(value) => formatDate(String(value))}
						/>
					}
				/>
				<ChartLegend content={<ChartLegendContent />} />
				<Bar dataKey="votes" fill="var(--color-votes)" radius={[4, 4, 0, 0]} />
				<Line
					type="monotone"
					dataKey="cumulativeVotes"
					stroke="var(--color-cumulativeVotes)"
					strokeWidth={2}
					dot={false}
				/>
			</ComposedChart>
		</ChartContainer>
	);
}
