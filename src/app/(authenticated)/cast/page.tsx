"use client";

import { IconArrowLeft } from "@tabler/icons-react";
import { CandidateSelection } from "@/components/candidate-selection";
import { ElectionInfo } from "@/components/election-info";
import { Button } from "@/components/ui/button";

export default function CastPage() {
	const votingMethod = "preferential"; // "single" | "preferential"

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
						onConfirm={(vote) => {
							console.log(vote);
						}}
					/>
				</div>
			</div>
		</div>
	);
}
