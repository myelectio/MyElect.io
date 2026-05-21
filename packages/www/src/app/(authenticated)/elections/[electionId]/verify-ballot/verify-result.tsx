import type { BallotData, ElectionCandidate } from "@myelect.io/client";
import { IconCheck } from "@tabler/icons-react";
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
import { Separator } from "@/components/ui/separator";
import {
	type API,
	getCandidates,
	getElection,
	getPositions,
} from "@/lib/api/endpoints";

interface VerifyResultProps {
	api: API;
	electionId: string;
	ballot: BallotData;
}

export const VerifyResult = async ({
	api,
	electionId,
	ballot,
}: VerifyResultProps) => {
	const [election, positions] = await Promise.all([
		getElection(api, electionId),
		getPositions(api, electionId),
	]);
	if (!election) notFound();

	const positionsWithCandidates = await Promise.all(
		positions.map(async (position) => {
			const votes = ballot.ballot.votes.filter(
				(vote) => vote.positionId === position.id,
			);
			const candidates = await getCandidates(api, electionId, `${position.id}`);
			return {
				...position,
				candidates: votes.map(
					(vote) =>
						candidates.find(
							(candidate) => candidate.user.id === vote.candidateId,
						) as ElectionCandidate,
				),
			};
		}),
	);

	return (
		<div className="w-full max-w-lg flex flex-col gap-6">
			<Card>
				<CardHeader className="items-center gap-2 text-center">
					<div className="flex size-12 items-center justify-center rounded-full bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400">
						<IconCheck size={24} />
					</div>
					<CardTitle>Ballot verified</CardTitle>
					<CardDescription>{ballot.election.title}</CardDescription>
				</CardHeader>
			</Card>

			<div className="flex flex-col gap-4">
				{positionsWithCandidates.map((position) => {
					return (
						<Card key={position.id}>
							<CardHeader className="pb-2">
								<CardTitle className="text-base">{position.title}</CardTitle>
								<CardDescription>
									{position.method === "PREFERENTIAL"
										? "Preferential voting"
										: "Single choice"}
								</CardDescription>
							</CardHeader>
							<CardContent>
								{position.method === "PREFERENTIAL" ? (
									<ol className="flex flex-col gap-1.5">
										{position.candidates.map((candidate, index) => (
											<li
												key={candidate.user.id}
												className="flex items-center gap-3"
											>
												<span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold">
													{index + 1}
												</span>
												<span className="text-sm">
													{candidate.user.firstName} {candidate.user.lastName}
												</span>
											</li>
										))}
									</ol>
								) : (
									<p className="text-sm font-medium">
										{position.candidates[0]?.user.firstName}{" "}
										{position.candidates[0]?.user.lastName}
									</p>
								)}
							</CardContent>
						</Card>
					);
				})}
			</div>

			<Separator />

			<div className="flex justify-between items-center">
				<Button
					variant="outline"
					nativeButton={false}
					render={<Link href={`/elections/${electionId}/verify-ballot`} />}
				>
					Verify another token
				</Button>
				<Button
					nativeButton={false}
					render={<Link href={`/elections/${electionId}`} />}
				>
					Return to election
				</Button>
			</div>
		</div>
	);
};
