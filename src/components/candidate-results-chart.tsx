"use client";

import { Bar, BarChart, Cell, XAxis, YAxis } from "recharts";
import {
	type ChartConfig,
	ChartContainer,
	ChartTooltip,
	ChartTooltipContent,
} from "@/components/ui/chart";
import type { CandidateResult } from "@/data/results";

const chartConfig = {
	votes: {
		label: "Votes",
	},
} satisfies ChartConfig;

export function CandidateResultsChart({
	candidates,
}: {
	candidates: CandidateResult[];
}) {
	return (
		<ChartContainer config={chartConfig} className="h-[200px] w-full">
			<BarChart data={candidates} layout="vertical" margin={{ left: 8, right: 32 }}>
				<XAxis type="number" hide />
				<YAxis
					type="category"
					dataKey="name"
					width={120}
					tickLine={false}
					axisLine={false}
					tick={{ fontSize: 13 }}
				/>
				<ChartTooltip content={<ChartTooltipContent />} />
				<Bar dataKey="votes" radius={4}>
					{candidates.map((entry) => (
						<Cell
							key={entry.id}
							fill={
								entry.isWinner
									? "var(--primary)"
									: "var(--muted-foreground)"
							}
							fillOpacity={entry.isWinner ? 1 : 0.45}
						/>
					))}
				</Bar>
			</BarChart>
		</ChartContainer>
	);
}
