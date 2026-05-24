import { IconLock } from "@tabler/icons-react";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { DemographicTurnoutChart } from "@/components/demographic-turnout-chart";
import { ParticipationChart } from "@/components/participation-chart";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { VotingTimelineChart } from "@/components/voting-timeline-chart";
import {
	getClub,
	getElection,
	getElectionDemographics,
	getElectionTimelineStatistics,
	isClubAdminOf,
} from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import BackButton from "../back-button";

const AccessDenied = ({
	backButton,
	description,
}: {
	backButton: ReactNode;
	description: ReactNode;
}) => {
	return (
		<Card>
			<CardContent className="flex flex-col items-center gap-4 py-12 text-center">
				<div className="rounded-full bg-muted p-4 text-muted-foreground">
					<IconLock className="size-8" />
				</div>
				<div className="max-w-md space-y-2">
					<h2 className="text-2xl font-semibold tracking-tight">
						Statistics are not available
					</h2>
					<p className="text-sm text-muted-foreground">{description}</p>
				</div>
				{backButton}
			</CardContent>
		</Card>
	);
};

export default async ({
	params,
}: PageProps<"/elections/[electionId]/demographics">) => {
	const { electionId } = await params;
	const api = await getServerApi();
	const election = await getElection(api, electionId);
	if (!election) notFound();
	const canViewElectionStatistics = await isClubAdminOf(
		api,
		`${election.clubId}`,
	);
	const backButton = <BackButton electionId={electionId} />;

	if (!canViewElectionStatistics)
		return (
			<AccessDenied
				backButton={backButton}
				description="Election demographic statistics are restricted to the club admin."
			/>
		);

	if (election.status !== "ENDED")
		return (
			<AccessDenied
				backButton={backButton}
				description="Election demographic statistics are available once voting has ended."
			/>
		);

	const [{ eligibleVoters, actualVoters, demographics }, votingTimeline, club] =
		await Promise.all([
			getElectionDemographics(api, electionId),
			getElectionTimelineStatistics(api, electionId),
			getClub(api, `${election.clubId}`),
		]);
	if (!club) notFound();
	const participationPct = Math.round((100 * actualVoters) / eligibleVoters);
	const notVoted = eligibleVoters - actualVoters;

	return (
		<div className="space-y-8">
			<div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
				<div>
					<h1 className="text-3xl font-semibold tracking-tight">
						{election?.title}
					</h1>
					<p className="mt-1 text-sm text-muted-foreground">{club.name}</p>
				</div>
				<div className="flex flex-wrap items-center gap-2">{backButton}</div>
			</div>

			<div className="grid grid-cols-3 gap-4">
				<Card size="sm">
					<CardHeader>
						<CardDescription>Eligible voters</CardDescription>
						<CardTitle className="text-2xl font-semibold tabular-nums">
							{eligibleVoters}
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
							{actualVoters}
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
							Overall split between voters who cast a ballot and those who did
							not.
						</CardDescription>
					</CardHeader>
					<CardContent className="grid gap-6 sm:grid-cols-[180px_1fr] sm:items-center">
						<ParticipationChart voted={actualVoters} total={eligibleVoters} />
						<dl className="space-y-3 text-sm">
							<div className="flex justify-between gap-4 border-b pb-2">
								<dt className="text-muted-foreground">Eligible</dt>
								<dd className="font-medium tabular-nums">{eligibleVoters}</dd>
							</div>
							<div className="flex justify-between gap-4 border-b pb-2">
								<dt className="text-muted-foreground">Voted</dt>
								<dd className="font-medium tabular-nums">{actualVoters}</dd>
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
							Daily ballots cast and cumulative turnout over the voting period.
						</CardDescription>
					</CardHeader>
					<CardContent>
						<VotingTimelineChart timeline={votingTimeline} />
					</CardContent>
				</Card>
			</div>

			<section className="space-y-4">
				<div>
					<h3 className="text-xl font-semibold">Voter Demographics</h3>
					<p className="mt-1 text-sm text-muted-foreground">
						Aggregate turnout by demographic group.
					</p>
				</div>
				<div className="grid gap-4 xl:grid-cols-2">
					{demographics.map((breakdown) => (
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

			{/* <Card className="bg-muted/20">
				<CardContent>
					<p className="text-sm text-muted-foreground">
						Demographic groups smaller than {result.privacy.minBucketSize}{" "}
						voters are hidden from aggregate charts.{" "}
						{result.privacy.suppressedBuckets
							? `${result.privacy.suppressedBuckets} bucket(s) were suppressed.`
							: "No buckets were suppressed."}
					</p>
				</CardContent>
			</Card> */}
		</div>
	);
};
