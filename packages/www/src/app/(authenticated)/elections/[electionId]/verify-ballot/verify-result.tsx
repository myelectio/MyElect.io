import type { ElectionCandidate, ElectionPosition } from "@myelect.io/client";
import { IconCheck } from "@tabler/icons-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

type CandidateWithName = ElectionCandidate & { name: string };
type PositionWithCandidates = ElectionPosition & {
	candidates: CandidateWithName[];
};

interface BallotData {
	election: { id: number; title: string };
	ballot: {
		id: number;
		submittedAt?: string | null;
		votes: { positionId: number; candidateId: number; preference: number }[];
	};
}

interface VerifyResultProps {
	electionId: string;
	ballot: BallotData;
	positions: PositionWithCandidates[];
}

export function VerifyResult({
	electionId,
	ballot,
	positions,
}: VerifyResultProps) {
	const submittedAt = ballot.ballot.submittedAt
		? new Date(ballot.ballot.submittedAt)
		: null;

	function getCandidateName(positionId: number, candidateId: number): string {
		const position = positions.find((p) => p.id === positionId);
		return (
			position?.candidates.find((c) => c.user.id === candidateId)?.name ??
			`Candidate #${candidateId}`
		);
	}

	function getPositionTitle(positionId: number): string {
		return (
			positions.find((p) => p.id === positionId)?.title ??
			`Position #${positionId}`
		);
	}

	function getPositionMethod(positionId: number) {
		return positions.find((p) => p.id === positionId)?.method ?? "PLURALITY";
	}

	// Group votes by positionId, sorted by preference
	const votesByPosition = ballot.ballot.votes.reduce<
		Record<number, typeof ballot.ballot.votes>
	>((acc, vote) => {
		if (!acc[vote.positionId]) acc[vote.positionId] = [];
		acc[vote.positionId]?.push(vote);
		return acc;
	}, {});

	for (const votes of Object.values(votesByPosition)) {
		votes.sort((a, b) => a.preference - b.preference);
	}

	return (
		<div className="w-full max-w-lg flex flex-col gap-6">
			<Card>
				<CardHeader className="items-center gap-2 text-center">
					<div className="flex size-12 items-center justify-center rounded-full bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400">
						<IconCheck size={24} />
					</div>
					<CardTitle>Ballot verified</CardTitle>
					<CardDescription>
						{ballot.election.title}
						{submittedAt && (
							<>
								{" · Submitted "}
								{submittedAt.toLocaleDateString([], {
									day: "numeric",
									month: "short",
									year: "numeric",
								})}
								{" at "}
								{submittedAt.toLocaleTimeString([], {
									hour: "2-digit",
									minute: "2-digit",
								})}
							</>
						)}
					</CardDescription>
				</CardHeader>
			</Card>

			<div className="flex flex-col gap-4">
				{Object.entries(votesByPosition).map(([positionIdStr, votes]) => {
					const positionId = Number(positionIdStr);
					const method = getPositionMethod(positionId);

					return (
						<Card key={positionId}>
							<CardHeader className="pb-2">
								<CardTitle className="text-base">
									{getPositionTitle(positionId)}
								</CardTitle>
								<CardDescription>
									{method === "PREFERENTIAL"
										? "Preferential voting"
										: "Single choice"}
								</CardDescription>
							</CardHeader>
							<CardContent>
								{method === "PREFERENTIAL" ? (
									<ol className="flex flex-col gap-1.5">
										{votes.map((vote) => (
											<li
												key={`${vote.positionId}-${vote.candidateId}`}
												className="flex items-center gap-3"
											>
												<span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold">
													{vote.preference}
												</span>
												<span className="text-sm">
													{getCandidateName(vote.positionId, vote.candidateId)}
												</span>
											</li>
										))}
									</ol>
								) : (
									<p className="text-sm font-medium">
										{getCandidateName(
											votes[0]?.positionId ?? 0,
											votes[0]?.candidateId ?? 0,
										)}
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
}
