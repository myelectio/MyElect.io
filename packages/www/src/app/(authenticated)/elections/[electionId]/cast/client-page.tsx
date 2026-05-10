"use client";

import type { ElectionCandidate, ElectionPosition } from "@myelect.io/client";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import {
	type Candidate,
	CandidateSelection,
} from "@/components/candidate-selection";

interface CastClientPageProps {
	positions: ElectionPosition[];
	candidates: ElectionCandidate[];
}

export function CastClientPage({ positions, candidates }: CastClientPageProps) {
	const { electionId } = useParams<{ electionId: string }>();
	const router = useRouter();
	const searchParams = useSearchParams();

	const restoreRaw = searchParams.get("restore");
	const restoreMethod = searchParams.get("method");
	let restoreCodes: string[] = [];
	try {
		restoreCodes = restoreRaw
			? decodeURIComponent(restoreRaw)
					.split(",")
					.map((c) => c.trim())
					.filter(Boolean)
			: [];
	} catch {
		restoreCodes = [];
	}

	const initialSelected =
		restoreMethod === "plurality" && restoreCodes.length === 1
			? restoreCodes[0]
			: undefined;
	const initialPreferences =
		restoreMethod === "preferential" && restoreCodes.length > 0
			? restoreCodes
			: undefined;

	const mappedCandidates: Candidate[] = candidates.map((c) => ({
		id: c.userId.toString(),
		name: `Candidate ${c.userId}`,
		bio: c.manifesto,
	}));

	return (
		<div className="flex flex-col mt-8 items-center mb-32 lg:mb-8">
			<CandidateSelection
				candidates={mappedCandidates}
				votingMethod={positions[0]?.method ?? "PLURALITY"}
				{...(initialSelected && { initialSelected })}
				{...(initialPreferences && { initialPreferences })}
				onConfirm={(vote) => {
					const voteParam = Array.isArray(vote) ? vote.join(",") : vote;
					const methodParam = (
						positions[0]?.method ?? "PLURALITY"
					).toLowerCase();
					router.push(
						`/elections/${electionId}/cast/confirmation?method=${methodParam}&vote=${encodeURIComponent(voteParam)}`,
					);
				}}
			/>
		</div>
	);
}
