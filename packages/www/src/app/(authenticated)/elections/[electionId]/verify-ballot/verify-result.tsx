import type { BallotData } from "@myelect.io/client";
import {
	IconArrowBackUp,
	IconDiscountCheckFilled,
	IconSearch,
} from "@tabler/icons-react";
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
				candidates: votes.map((vote) => {
					const candidate = candidates.find(
						(candidate) => candidate.userId === vote.candidateId,
					);
					if (!candidate) throw new Error();
					return candidate;
				}),
			};
		}),
	);

	return (
		<div className="w-full max-w-lg flex flex-col gap-8">
			<Card>
				<CardHeader className="flex flex-col items-center gap-2 text-center">
					<IconDiscountCheckFilled
						className="text-green-600 dark:text-green-400"
						size={48}
					/>
					<CardTitle className="text-2xl font-semibold tracking-tight">
						The ballot is verified
					</CardTitle>
					<CardDescription>{election.title}</CardDescription>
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
												key={candidate.userId}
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
									<p className="text-sm">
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
					<IconSearch />
					Verify another token
				</Button>
				<Button
					nativeButton={false}
					render={<Link href={`/elections/${electionId}`} />}
				>
					<IconArrowBackUp />
					Return to election
				</Button>
			</div>
		</div>
	);
};
