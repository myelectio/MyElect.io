import { IconArrowLeft } from "@tabler/icons-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import {
	getClub,
	getElection,
	getPositions,
	getResults,
} from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import PluralityResult from "./plurality-result";
import PreferentialResult from "./preferential-result";

export default async function ElectionResultPage({
	params,
}: PageProps<"/elections/[electionId]/results">) {
	const { electionId } = await params;
	const api = await getServerApi();
	const election = await getElection(api, electionId);
	if (!election) notFound();
	if (election.status !== "ENDED")
		return (
			<Card>
				<CardContent className="py-12 text-center text-muted-foreground">
					Results will be available after voting ends.
				</CardContent>
			</Card>
		);

	const [club, positions, results] = await Promise.all([
		getClub(api, `${election.clubId}`),
		getPositions(api, electionId),
		getResults(api, electionId),
	]);
	if (!club) notFound();

	return (
		<div className="space-y-8">
			<div className="flex flex-col gap-y-4">
				<div>
					<Button
						variant="outline"
						nativeButton={false}
						render={<Link href="." />}
					>
						<IconArrowLeft />
						Back to election
					</Button>
				</div>
				<div>
					<h1 className="text-3xl font-semibold tracking-tight">
						{election.title}
					</h1>
					<p className="mt-1 text-muted-foreground">{club.name}</p>
				</div>
			</div>

			{results ? (
				<>
					<div className="grid gap-4 md:grid-cols-2">
						<Card size="sm">
							<CardHeader>
								<CardDescription>Votes cast</CardDescription>
								<CardTitle className="text-2xl font-semibold tabular-nums">
									TODO: Turnout rate
								</CardTitle>
							</CardHeader>
						</Card>
					</div>

					<section className="space-y-4">
						<div>
							<h3 className="text-xl font-semibold">
								Vote Breakdown by Position
							</h3>
							<p className="mt-1 text-sm text-muted-foreground">
								Final candidate totals for each ballot contest.
							</p>
						</div>
						<div className="grid gap-4 lg:grid-cols-2">
							{results.map((result) => {
								const position = positions.find(
									(position) => position.id === result.positionId,
								);
								if (!position) throw new Error();
								if (position.method === "PREFERENTIAL")
									return (
										<PreferentialResult
											key={result.id}
											api={api}
											result={result}
											electionId={electionId}
											positionId={`${position.id}`}
											position={position}
										/>
									);
								if (position.method === "PLURALITY")
									return (
										<PluralityResult
											key={result.id}
											api={api}
											result={result}
											electionId={electionId}
											positionId={`${position.id}`}
											position={position}
										/>
									);
								return void (position.method satisfies never);
							})}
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
