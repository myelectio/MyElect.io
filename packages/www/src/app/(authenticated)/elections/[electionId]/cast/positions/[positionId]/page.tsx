import { Suspense } from "react";
import {
	getElectionCandidates,
	getElectionPositions,
	getUsers,
} from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import RandomizedCandidateSelection from "./randomized-candidate-selection";

export default async ({
	params,
}: {
	params: Promise<{ electionId: string; positionId: string }>;
}) => {
	const { electionId, positionId } = await params;

	const api = await getServerApi();
	const [positions, candidates, users] = await Promise.all([
		getElectionPositions(api, electionId),
		getElectionCandidates(api, electionId, positionId),
		getUsers(api),
	]);

	const position = positions.find((p) => `${p.id}` === `${positionId}`);
	if (!position) throw new Error("Position not found");

	const userMap = new Map(
		users.map((u) => [u.id, `${u.firstName} ${u.lastName}`]),
	);

	const candidatesWithNames = candidates.map((c) => ({
		...c,
		name: userMap.get(c.userId) ?? `Candidate ${c.userId}`,
	}));

	const positionIndex = positions.findIndex(
		(p) => `${p.id}` === `${positionId}`,
	);
	const nextPosition = positions[positionIndex + 1];
	const nextHref = nextPosition
		? `/elections/${electionId}/cast/positions/${nextPosition.id}`
		: `/elections/${electionId}/cast/summary`;

	return (
		<div className="flex flex-col mt-8 items-center mb-32 lg:mb-8">
			<p className="text-xs text-muted-foreground mb-1">
				Question {positionIndex + 1} of {positions.length}
			</p>
			<h1 className="text-xl font-bold mb-6">{position.title}</h1>
			<Suspense>
				<RandomizedCandidateSelection
					positionId={position.id}
					votingMethod={position.method}
					candidates={candidatesWithNames}
					nextHref={nextHref}
					positionIndex={positionIndex}
					totalPositions={positions.length}
				/>
			</Suspense>
		</div>
	);
};
