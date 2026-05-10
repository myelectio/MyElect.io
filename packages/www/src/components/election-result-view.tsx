import { IconArrowLeft } from "@tabler/icons-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CandidateResultsChart } from "@/components/candidate-results-chart";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { results } from "@/data/results";
import getServerApi from "@/lib/api/server";

export async function ElectionResultView({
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
		.$get({
			param: { electionId },
		})
		.then((response) =>
			response.status === 200 ? response.json() : notFound(),
		);
	const club = await api.clubs[":clubId"]
		.$get({
			param: { clubId: `${election.clubId}` },
		})
		.then((response) =>
			response.status === 200 ? response.json() : notFound(),
		);
	const result = results.find((item) => item.electionId === electionId);
	const candidateCount =
		result?.positions.reduce(
			(total, position) => total + position.candidates.length,
			0,
		) ?? 0;

	return (
		<div className="space-y-8">
			<div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
				<div>
					<h1 className="text-3xl font-bold">{election.title}</h1>
					<p className="mt-1 text-muted-foreground">{club.name}</p>
				</div>
				<Button
					variant="outline"
					nativeButton={false}
					render={<Link href={backHref} />}
				>
					<IconArrowLeft />
					{backLabel}
				</Button>
			</div>

			{result ? (
				<>
					<div className="grid gap-4 md:grid-cols-3">
						<Card size="sm">
							<CardHeader>
								<CardDescription>Votes cast</CardDescription>
								<CardTitle className="text-2xl font-semibold tabular-nums">
									{result.actualVoters.toLocaleString()}
								</CardTitle>
							</CardHeader>
						</Card>
						<Card size="sm">
							<CardHeader>
								<CardDescription>Ballot contests</CardDescription>
								<CardTitle className="text-2xl font-semibold tabular-nums">
									{result.positions.length}
								</CardTitle>
							</CardHeader>
						</Card>
						<Card size="sm">
							<CardHeader>
								<CardDescription>Candidates</CardDescription>
								<CardTitle className="text-2xl font-semibold tabular-nums">
									{candidateCount}
								</CardTitle>
							</CardHeader>
						</Card>
					</div>

					<section className="space-y-4">
						<div>
							<h2 className="text-xl font-semibold">
								Vote Breakdown by Position
							</h2>
							<p className="mt-1 text-sm text-muted-foreground">
								Final candidate totals for each ballot contest.
							</p>
						</div>
						<div className="grid gap-4 lg:grid-cols-2">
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
					</section>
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
