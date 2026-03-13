"use client";

import { IconArrowLeft } from "@tabler/icons-react";
import { useState } from "react";
import {
	CandidateSelection,
	candidates,
} from "@/components/candidate-selection";
import { ElectionInfo } from "@/components/election-info";
import { Button } from "@/components/ui/button";

export default function CastPage() {
	const [selected, setSelected] = useState<string | null>(null);
	const selectedCandidate = candidates.find((c) => c.code === selected);

	return (
		<div className="grid min-h-svh lg:grid-cols-2 lg:h-svh">
			<div className="flex flex-col gap-4 p-6 md:p-10">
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
			<div className="bg-muted dark:brightness-[0.2] dark:grayscale overflow-y-auto">
				<div className="flex flex-col mt-10 items-center mb-32 lg:mb-10">
					<CandidateSelection selected={selected} onSelect={setSelected} />
				</div>
				<div className="border-t bg-muted px-10 pt-4 pb-10 flex items-center justify-between fixed w-full lg:sticky bottom-0">
					<p className="text-sm text-muted-foreground">
						{selectedCandidate ? (
							<>
								You will cast a vote for{" "}
								<strong className="font-semibold text-foreground">
									{selectedCandidate.name}
								</strong>{" "}
								in this election
							</>
						) : (
							"You haven't cast a vote in this election"
						)}
					</p>
					<Button disabled={!selected}>Confirm vote</Button>
				</div>
			</div>
		</div>
	);
}
