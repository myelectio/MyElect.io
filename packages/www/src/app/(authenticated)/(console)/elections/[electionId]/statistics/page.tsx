// TODO: Replace mock data imports with server actions once D1 is wired

import Link from "next/link";
import { CandidateResultsChart } from "@/components/candidate-results-chart";
import { ParticipationChart } from "@/components/participation-chart";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { clubs } from "@/data/clubs";
import { elections } from "@/data/elections";
import { results } from "@/data/results";

export default async function ElectionStatisticsPage({
	params,
}: PageProps<"/elections/[electionId]/statistics">) {
	const { electionId } = await params;
	const election = elections.find((e) => e.id === electionId);
	const club = clubs.find((c) => c.id === election?.clubId);
	const result = results.find((r) => r.electionId === electionId);

	const participationPct = result
		? Math.round((result.actualVoters / result.eligibleVoters) * 100)
		: 0;

	return (
		<div className="px-6 lg:px-8 py-6 space-y-8">
			{/* Header */}
			<div className="flex items-start justify-between gap-4">
				<div>
					<h1 className="text-3xl font-bold">{election?.title}</h1>
					<p className="text-muted-foreground mt-1">{club?.name}</p>
				</div>
				<Link href={`/elections/${electionId}/result`}>
					<Button variant="outline">Back to Results</Button>
				</Link>
			</div>

			{result ? (
				<>
					{/* Participation */}
					<Card>
						<CardHeader>
							<CardTitle>Voter Participation</CardTitle>
						</CardHeader>
						<CardContent className="flex flex-col sm:flex-row items-center gap-8">
							<ParticipationChart
								voted={result.actualVoters}
								total={result.eligibleVoters}
							/>
							<div className="space-y-4 text-sm">
								<div>
									<p className="text-muted-foreground">Eligible Voters</p>
									<p className="text-2xl font-bold">{result.eligibleVoters}</p>
								</div>
								<div>
									<p className="text-muted-foreground">Votes Cast</p>
									<p className="text-2xl font-bold">{result.actualVoters}</p>
								</div>
								<div>
									<p className="text-muted-foreground">Turnout</p>
									<p className="text-2xl font-bold">{participationPct}%</p>
								</div>
							</div>
						</CardContent>
					</Card>

					{/* Vote breakdown per position */}
					<div className="space-y-6">
						<h2 className="text-xl font-semibold">
							Vote Breakdown by Position
						</h2>
						<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
							{result.positions.map((position) => (
								<Card key={position.positionId}>
									<CardHeader>
										<CardTitle className="text-base">
											{position.positionTitle}
										</CardTitle>
									</CardHeader>
									<CardContent>
										<CandidateResultsChart candidates={position.candidates} />
									</CardContent>
								</Card>
							))}
						</div>
					</div>
				</>
			) : (
				<p className="text-muted-foreground text-center py-12">
					Results are not yet available for this election.
				</p>
			)}
		</div>
	);
}
