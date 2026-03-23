"use client";

import { IconArrowLeft } from "@tabler/icons-react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { CandidateSelection } from "@/components/candidate-selection";
import { ElectionInfo } from "@/components/election-info";
import { Button } from "@/components/ui/button";
import { VotingMethod } from "@/model/schema";

export default function CastPage() {
	// TODO: replace with real election data from DB
	const votingMethod: VotingMethod = VotingMethod.Preferential;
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

	return (
		<div className="grid min-h-svh lg:grid-cols-2 lg:h-svh">
			<div className="flex flex-col gap-4 p-8">
				<div className="flex gap-2 justify-start">
					<Button variant="ghost">
						<IconArrowLeft /> Back
					</Button>
				</div>
				<div className="flex flex-1 items-center justify-center">
					<div className="w-full max-w-md">
						<ElectionInfo />
					</div>
				</div>
			</div>
			<div className="bg-muted dark:brightness-[0.2] dark:grayscale overflow-y-auto px-8">
				<div className="flex flex-col mt-8 items-center mb-32 lg:mb-8">
					<CandidateSelection
						votingMethod={votingMethod}
						{...(initialSelected && { initialSelected })}
						{...(initialPreferences && { initialPreferences })}
						onConfirm={(vote) => {
							const voteParam = Array.isArray(vote) ? vote.join(",") : vote;
							const methodParam = VotingMethod[votingMethod].toLowerCase();
							router.push(
								`/elections/${electionId}/cast/confirmation?method=${methodParam}&vote=${encodeURIComponent(voteParam)}`,
							);
						}}
					/>
				</div>
			</div>
		</div>
	);
}
