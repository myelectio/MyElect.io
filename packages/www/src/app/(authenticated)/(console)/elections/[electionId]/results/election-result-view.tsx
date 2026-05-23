import type { Election, ElectionPosition } from "@myelect.io/client";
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
import { type ElectionResult, results as mockResults } from "@/data/results";
import { getClub, getPositions, getResults } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import PluralityResult from "./plurality-result";
import PreferentialResult from "./preferential-result";

export async function ElectionResultView({
	backHref,
	backLabel = "Back to election",
	election,
}: {
	backHref: string;
	backLabel?: string;
	election: Election;
}) {
	const api = await getServerApi();
	const [club, positions, results] = await Promise.all([
		getClub(api, `${election.clubId}`),
		getPositions(api, `${election.id}`),
		getResults(api, `${election.id}`),
	]);
	if (!club) notFound();
	const mockResult = mockResults[0] as ElectionResult;

	return (
		<div className="space-y-8">
			<div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
				<div>
					<h1 className="text-3xl font-semibold tracking-tight">
						{election.title}
					</h1>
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

			{results ? (
				<>
					<div className="grid gap-4 md:grid-cols-2">
						<Card size="sm">
							<CardHeader>
								<CardDescription>Votes cast</CardDescription>
								<CardTitle className="text-2xl font-semibold tabular-nums">
									{mockResult.actualVoters.toLocaleString()}
								</CardTitle>
							</CardHeader>
						</Card>
						<Card size="sm">
							<CardHeader>
								<CardDescription>Ballot contests</CardDescription>
								<CardTitle className="text-2xl font-semibold tabular-nums">
									{mockResult.positions.length}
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
							{results.map((result) => {
								const position = positions.find(
									(position) => position.id === result.positionId,
								) as ElectionPosition;
								if (position.method === "PREFERENTIAL")
									return (
										<PreferentialResult
											api={api}
											result={result}
											position={position}
										/>
									);
								if (position.method === "PLURALITY")
									return (
										<PluralityResult
											api={api}
											result={result}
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
