"use client";

import type { ElectionCandidate, ElectionPosition } from "@myelect.io/client";
import { CandidateSelection } from "./positions/[positionId]/candidate-selection";

interface CastClientPageProps {
	positions: ElectionPosition[];
	candidates: ElectionCandidate[];
}

export function CastClientPage({ positions, candidates }: CastClientPageProps) {
	return (
		<div className="flex flex-col mt-8 items-center mb-32 lg:mb-8">
			<CandidateSelection
				candidates={candidates}
				votingMethod={positions[0]?.method ?? "PLURALITY"}
			/>
		</div>
	);
}
