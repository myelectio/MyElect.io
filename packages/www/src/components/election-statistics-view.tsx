import { IconArrowLeft } from "@tabler/icons-react";
import Link from "next/link";
import { DemographicTurnoutChart } from "@/components/demographic-turnout-chart";
import { ParticipationChart } from "@/components/participation-chart";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { VotingTimelineChart } from "@/components/voting-timeline-chart";
import { getElectionStatistics } from "@/data/election-statistics";
import { getTurnoutRate } from "@/data/results";
import getServerApi from "@/lib/api/server";
import { notFound } from "next/navigation";

export async function ElectionStatisticsView({
	backHref,
	backLabel = "Back to election",
	electionId,
}: {
	backHref: string;
	backLabel?: string;
	electionId: string;
}) {
	const api = await getServerApi();
	const election = await api.elections[":electionId"]
		.$get({ param: { electionId } })
		.then((response) =>
			response.status === 200 ? response.json() : notFound(),
		);
	const club = await api.clubs[":clubId"]
		.$get({ param: { clubId: `${election.clubId}` } })
		.then((response) =>
			response.status === 200 ? response.json() : notFound(),
		);
	const result = await getElectionStatistics(electionId);

	const participationPct = result
		? getTurnoutRate(result.actualVoters, result.eligibleVoters)
		: 0;
	const notVoted = result ? result.eligibleVoters - result.actualVoters : 0;
	const generatedAt = result
		? new Intl.DateTimeFormat("en-AU", {
				dateStyle: "medium",
				timeStyle: "short",
			}).format(new Date(result.generatedAt))
		: "";

	return (
		<div className="space-y-8">
			<div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
				<div>
					<h1 className="text-3xl font-bold">{election?.title}</h1>
					<p className="mt-1 text-muted-foreground">
						{club?.name}
						{generatedAt ? ` · Generated ${generatedAt}` : ""}
					</p>
				</div>
				<div className="flex flex-wrap items-center gap-2">
					<Button
						variant="outline"
						nativeButton={false}
						render={<Link href={backHref} />}
					>
						<IconArrowLeft />
						{backLabel}
					</Button>
				</div>
			</div>

			{result ? (
				<>
					<div className="grid grid-cols-3 gap-4">
						<Card size="sm">
							<CardHeader>
								<CardDescription>Eligible voters</CardDescription>
								<CardTitle className="text-2xl font-semibold tabular-nums">
									{result.eligibleVoters.toLocaleString()}
								</CardTitle>
							</CardHeader>
							<CardContent className="text-xs text-muted-foreground">
								Registered voters included in this election.
							</CardContent>
						</Card>
						<Card size="sm">
							<CardHeader>
								<CardDescription>Votes cast</CardDescription>
								<CardTitle className="text-2xl font-semibold tabular-nums">
									{result.actualVoters.toLocaleString()}
								</CardTitle>
							</CardHeader>
							<CardContent className="text-xs text-muted-foreground">
								{notVoted.toLocaleString()} voters did not participate.
							</CardContent>
						</Card>
						<Card size="sm">
							<CardHeader>
								<CardDescription>Turnout</CardDescription>
								<CardTitle className="text-2xl font-semibold tabular-nums">
									{participationPct}%
								</CardTitle>
							</CardHeader>
							<CardContent className="text-xs text-muted-foreground">
								Overall participation rate.
							</CardContent>
						</Card>
					</div>

					<div className="grid gap-4 xl:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
						<Card>
							<CardHeader>
								<CardTitle>Voter Participation</CardTitle>
								<CardDescription>
									Overall split between voters who cast a ballot and those who
									did not.
								</CardDescription>
							</CardHeader>
							<CardContent className="grid gap-6 sm:grid-cols-[180px_1fr] sm:items-center">
								<ParticipationChart
									voted={result.actualVoters}
									total={result.eligibleVoters}
								/>
								<dl className="space-y-3 text-sm">
									<div className="flex justify-between gap-4 border-b pb-2">
										<dt className="text-muted-foreground">Eligible</dt>
										<dd className="font-medium tabular-nums">
											{result.eligibleVoters.toLocaleString()}
										</dd>
									</div>
									<div className="flex justify-between gap-4 border-b pb-2">
										<dt className="text-muted-foreground">Voted</dt>
										<dd className="font-medium tabular-nums">
											{result.actualVoters.toLocaleString()}
										</dd>
									</div>
									<div className="flex justify-between gap-4 border-b pb-2">
										<dt className="text-muted-foreground">Not voted</dt>
										<dd className="font-medium tabular-nums">
											{notVoted.toLocaleString()}
										</dd>
									</div>
									<div className="flex justify-between gap-4">
										<dt className="text-muted-foreground">Turnout</dt>
										<dd className="font-medium tabular-nums">
											{participationPct}%
										</dd>
									</div>
								</dl>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<CardTitle>Voting Timeline</CardTitle>
								<CardDescription>
									Daily ballots cast and cumulative turnout over the voting
									period.
								</CardDescription>
							</CardHeader>
							<CardContent>
								<VotingTimelineChart timeline={result.votingTimeline} />
							</CardContent>
						</Card>
					</div>

					<section className="space-y-4">
						<div>
							<h2 className="text-xl font-semibold">Voter Demographics</h2>
							<p className="mt-1 text-sm text-muted-foreground">
								Aggregate turnout by demographic group.
							</p>
						</div>
						<div className="grid gap-4 xl:grid-cols-2">
							{result.demographics.map((breakdown) => (
								<Card key={breakdown.key}>
									<CardHeader>
										<CardTitle>{breakdown.label}</CardTitle>
										<CardDescription>{breakdown.description}</CardDescription>
									</CardHeader>
									<CardContent>
										<DemographicTurnoutChart breakdown={breakdown} />
									</CardContent>
								</Card>
							))}
						</div>
					</section>

					<Card className="bg-muted/20">
						<CardContent>
							<p className="text-sm text-muted-foreground">
								Demographic groups smaller than {result.privacy.minBucketSize}{" "}
								voters are hidden from aggregate charts.{" "}
								{result.privacy.suppressedBuckets > 0
									? `${result.privacy.suppressedBuckets} bucket(s) were suppressed.`
									: "No buckets were suppressed."}
							</p>
						</CardContent>
					</Card>
				</>
			) : (
				<Card>
					<CardContent className="py-12 text-center text-muted-foreground">
						Results are not yet available for this election.
					</CardContent>
				</Card>
			)}
		</div>
	);
}
