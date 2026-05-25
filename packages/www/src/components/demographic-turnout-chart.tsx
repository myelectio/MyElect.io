"use client";

import type { ElectionDemographics } from "@myelect.io/client";
import {
	Bar,
	BarChart,
	CartesianGrid,
	LabelList,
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

const chartConfig = {
	actualVoters: {
		label: "Voted",
		color: "#2563eb",
	},
	eligibleVoters: {
		label: "Eligible",
		color: "#64748b",
	},
} satisfies ChartConfig;

function getBucketTurnout(actualVoters: number, eligibleVoters: number) {
	if (eligibleVoters === 0) {
		return 0;
	}

	return Math.round((actualVoters / eligibleVoters) * 100);
}

export function DemographicTurnoutChart({
	breakdown,
}: {
	breakdown: ElectionDemographics["demographics"][number];
}) {
	const chartData = breakdown.buckets.map((bucket) => ({
		...bucket,
		turnoutRate: getBucketTurnout(bucket.actualVoters, bucket.eligibleVoters),
	}));

	return (
		<div className="space-y-4">
			<ChartContainer config={chartConfig} className="aspect-auto h-65 w-full">
				<BarChart
					accessibilityLayer
					data={chartData}
					layout="vertical"
					margin={{ left: 8, right: 24 }}
				>
					<CartesianGrid horizontal={false} />
					<XAxis
						type="number"
						tickLine={false}
						axisLine={false}
						tickFormatter={(value) => Number(value).toLocaleString()}
					/>
					<YAxis
						type="category"
						dataKey="label"
						width={92}
						tickLine={false}
						axisLine={false}
						tickMargin={8}
						tick={{ fontSize: 12 }}
					/>
					<ChartTooltip content={<ChartTooltipContent />} />
					<ChartLegend content={<ChartLegendContent />} />
					<Bar
						dataKey="eligibleVoters"
						fill="var(--color-eligibleVoters)"
						radius={[0, 4, 4, 0]}
					>
						<LabelList
							dataKey="eligibleVoters"
							position="right"
							offset={6}
							className="fill-foreground"
							fontSize={12}
						/>
					</Bar>
					<Bar
						dataKey="actualVoters"
						fill="var(--color-actualVoters)"
						radius={[0, 4, 4, 0]}
					>
						<LabelList
							dataKey="actualVoters"
							position="right"
							offset={6}
							className="fill-foreground"
							fontSize={12}
						/>
					</Bar>
				</BarChart>
			</ChartContainer>
			<div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
				{chartData.map((bucket) => (
					<div
						key={bucket.id}
						className="rounded-md border bg-muted/20 px-3 py-2"
					>
						<div className="truncate text-sm font-medium">{bucket.label}</div>
						<div className="mt-1 text-xs text-muted-foreground">
							{bucket.actualVoters} of {bucket.eligibleVoters} voted
						</div>
						<div className="mt-1 text-sm font-semibold">
							{bucket.turnoutRate}%
						</div>
					</div>
				))}
			</div>
		</div>
	);
}
