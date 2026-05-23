import type {
	ElectionCandidate,
	ElectionPosition,
	ElectionResult,
} from "@myelect.io/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
	Bar,
	BarChart,
	type ChartConfig,
	ChartContainer,
	ChartTooltip,
	ChartTooltipContent,
	XAxis,
	YAxis,
} from "@/components/ui/chart";
import { type API, getCandidates } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";

const chartConfig = {
	votes: {
		label: "Votes",
		color: "var(--chart-1)",
	},
} satisfies ChartConfig;

const sortTallies = (
	tallies: ElectionResult["rounds"][number]["tallies"],
	winners: ElectionResult["winners"],
) => {
	const winnerTallies: ElectionResult["rounds"][number]["tallies"] = [];
	for (const winner of winners) {
		const index = tallies.findIndex(
			(tally) => tally.candidateId === winner.candidateId,
		);
		if (index === -1) continue;
		const [tally] = tallies.splice(index, 1) as [(typeof tallies)[number]];
		winnerTallies.push(tally);
	}
	tallies.sort((a, b) => b.count - a.count);
	tallies.unshift(...winnerTallies);
	return tallies;
};

type Props = {
	api?: API;
	result: ElectionResult;
	electionId: string;
	positionId: string;
	position: Pick<ElectionPosition, "title">;
};

export default async ({
	api,
	result,
	electionId,
	positionId,
	position,
}: Props) => {
	if (!api) api = await getServerApi();
	const candidates = await getCandidates(api, electionId, positionId);
	const chartData = sortTallies(
		(result.rounds[0] as ElectionResult["rounds"][number]).tallies,
		result.winners,
	).map((tally) => {
		const candidate = candidates.find(
			(candidate) => candidate.userId === tally.candidateId,
		) as ElectionCandidate;

		return {
			candidate: `${candidate.user.firstName} ${candidate.user.lastName}`,
			votes: tally.count,
		};
	});

	return (
		<Card>
			<CardHeader>
				<CardTitle>{position.title}</CardTitle>
			</CardHeader>
			<CardContent>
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
			</CardContent>
		</Card>
	);
};
