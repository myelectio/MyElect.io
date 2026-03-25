"use client";

import { Cell, Pie, PieChart } from "recharts";
import {
	type ChartConfig,
	ChartContainer,
	ChartTooltip,
	ChartTooltipContent,
} from "@/components/ui/chart";

const chartConfig = {
	voted: {
		label: "Voted",
	},
	notVoted: {
		label: "Not Voted",
	},
} satisfies ChartConfig;

export function ParticipationChart({
	voted,
	total,
}: {
	voted: number;
	total: number;
}) {
	const notVoted = total - voted;
	const data = [
		{ name: "voted", value: voted },
		{ name: "notVoted", value: notVoted },
	];

	return (
		<ChartContainer
			config={chartConfig}
			className="h-[180px] w-full max-w-[180px]"
		>
			<PieChart>
				<Pie
					data={data}
					dataKey="value"
					nameKey="name"
					innerRadius={50}
					outerRadius={75}
					strokeWidth={2}
				>
					<Cell fill="var(--primary)" />
					<Cell fill="var(--muted)" />
				</Pie>
				<ChartTooltip content={<ChartTooltipContent hideLabel />} />
			</PieChart>
		</ChartContainer>
	);
}
