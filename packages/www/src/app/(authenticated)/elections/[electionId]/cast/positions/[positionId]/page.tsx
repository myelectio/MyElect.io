import { Suspense } from "react";
import { getCandidates, getPositions } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import RandomizedCandidateSelection from "./randomized-candidate-selection";

export default async ({
	params,
}: {
	params: Promise<{ electionId: string; positionId: string }>;
}) => {
	const { electionId, positionId } = await params;

	const api = await getServerApi();
	const [positions, candidates] = await Promise.all([
		getPositions(api, electionId),
		getCandidates(api, electionId, positionId),
	]);

	const position = positions.find((p) => `${p.id}` === `${positionId}`);
	if (!position) throw new Error("Position not found");

	const candidatesWithNames = candidates.map((c) => ({
		...c,
		name: `${c.user.firstName} ${c.user.lastName}`.trim() || c.user.email,
	}));

	const positionIndex = positions.findIndex(
		(p) => `${p.id}` === `${positionId}`,
	);
	const nextPosition = positions[positionIndex + 1];
	const nextHref = nextPosition
		? `/elections/${electionId}/cast/positions/${nextPosition.id}`
		: `/elections/${electionId}/cast/summary`;

	return (
		<div className="flex flex-col mt-8 items-center mb-32 lg:mb-8 gap-y-8">
			<div className="text-center w-full">
				<p className="text-xs text-muted-foreground mb-2">
					Question {positionIndex + 1} of {positions.length}
				</p>
				<h2 className="text-2xl font-semibold tracking-tight">
					{position.title}
				</h2>
			</div>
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
