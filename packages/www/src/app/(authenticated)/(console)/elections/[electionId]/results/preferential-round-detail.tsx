import type {
	ElectionCandidate,
	ElectionCandidateWithId,
	ElectionResult,
} from "@myelect.io/client";
import { Bar, BarChart, XAxis, YAxis } from "recharts";
import {
	type ChartConfig,
	ChartContainer,
	ChartTooltip,
	ChartTooltipContent,
} from "@/components/ui/chart";

const chartConfig = {
	votes: {
		label: "Votes",
		color: "var(--chart-1)",
	},
} satisfies ChartConfig;

type Props = {
	round: ElectionResult["rounds"][number];
	candidates: ElectionCandidateWithId[];
};

export default ({ round, candidates }: Props) => {
	const chartData = round.tallies
		.sort((a, b) => b.count - a.count)
		.map((tally) => {
			const candidate = candidates.find(
				(candidate) => candidate.userId === tally.candidateId,
			) as ElectionCandidate;

			return {
				candidate: `${candidate.user.firstName} ${candidate.user.lastName}`,
				votes: tally.count,
			};
		});

	return (
		<ChartContainer config={chartConfig}>
			<BarChart accessibilityLayer data={chartData} layout="vertical">
				<XAxis type="number" dataKey="votes" hide />
				<YAxis
					dataKey="candidate"
					type="category"
					tickLine={false}
					tickMargin={10}
					axisLine={false}
				/>
				<ChartTooltip
					cursor={false}
					content={<ChartTooltipContent hideLabel />}
				/>
				<Bar dataKey="votes" fill="var(--color-votes)" radius={5} />
			</BarChart>
		</ChartContainer>
	);
};
