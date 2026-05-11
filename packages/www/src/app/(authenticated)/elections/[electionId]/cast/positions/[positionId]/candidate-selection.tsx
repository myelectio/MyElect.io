"use client";

import type { ElectionCandidate, VotingMethod } from "@myelect.io/client";
import { useState } from "react";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type CandidateId = ElectionCandidate["userId"];

interface CandidateSelectionProps {
	candidates: ElectionCandidate[];
	votingMethod: VotingMethod;
	onConfirm?: (vote: CandidateId[]) => void;
}

export function CandidateSelection({
	candidates,
	votingMethod,
	onConfirm,
}: CandidateSelectionProps) {
	const [selected, setSelected] = useState<CandidateId[]>([]);

	function handleSingleSelect(code: CandidateId) {
		setSelected((prev) => (prev.includes(code) ? [] : [code]));
	}

	function handlePreferentialPress(code: CandidateId) {
		setSelected((prev) => {
			const idx = prev.indexOf(code);
			if (idx !== -1) return prev.filter((c) => c !== code);
			return [...prev, code];
		});
	}

	function handleConfirm() {
		if (selected.length) onConfirm?.(selected);
	}

	// Summary bar text
	function renderSummary() {
		if (votingMethod === "PLURALITY") {
			const candidate = selected.flatMap((id) =>
				candidates.filter((c) => c.userId === id),
			)[0];
			return candidate ? (
				<>
					You will cast your vote for{" "}
					<strong className="font-semibold text-foreground">
						{candidate.userId}
					</strong>
				</>
			) : (
				"You haven't selected a candidate"
			);
		}

		// Preferential
		if (!selected[0]) return "Select candidates in your order of preference";
		const first = candidates.find((c) => c.userId === selected[0]);
		const allRanked = selected.length === candidates.length;
		return (
			<>
				You have ranked{" "}
				<strong className="font-semibold text-foreground">
					{allRanked ? "all" : selected.length} of {candidates.length}
				</strong>{" "}
				candidates. First preference:{" "}
				<strong className="font-semibold text-foreground">
					{first?.userId}
				</strong>
			</>
		);
	}

	const canConfirm =
		votingMethod === "PLURALITY" ? !!selected : selected.length > 0;

	return (
		<>
			<div className="w-full">
				<Accordion className="w-full">
					{candidates.map((candidate) => {
						const isSelected =
							votingMethod === "PLURALITY" && selected[0] === candidate.userId;
						const rank =
							votingMethod === "PREFERENTIAL"
								? selected.indexOf(candidate.userId) + 1 || null
								: null;
						const isRanked = rank !== null;
						const isHighlighted = isSelected || isRanked;

						return (
							<div
								key={candidate.userId}
								className={cn(
									"px-4 mb-4 last:mb-0 rounded-lg border bg-card flex items-start gap-4",
									isHighlighted && "border-primary",
								)}
							>
								{/* Single: radio-style circle | Preferential: rank number button */}
								<button
									type="button"
									onClick={() =>
										votingMethod === "PLURALITY"
											? handleSingleSelect(candidate.userId)
											: handlePreferentialPress(candidate.userId)
									}
									className={cn(
										"mt-3 w-8 h-8 rounded-full border-2 text-xs font-bold flex items-center justify-center shrink-0 transition-colors",
										isHighlighted
											? "bg-primary border-primary text-primary-foreground"
											: "border-muted-foreground/40 text-muted-foreground hover:border-primary hover:text-primary",
									)}
									aria-label={
										votingMethod === "PLURALITY"
											? `Vote for ${candidate.userId}`
											: isRanked
												? `Remove preference ${rank} for ${candidate.userId}`
												: `Set next preference for ${candidate.userId}`
									}
								>
									{/* Single: dot when selected | Preferential: rank number */}
									{votingMethod === "PLURALITY" ? (
										isSelected ? (
											<span className="w-2 h-2 rounded-full bg-white block" />
										) : null
									) : isRanked ? (
										rank
									) : null}
								</button>

								<AccordionItem value={candidate.userId} className="w-full my-2">
									<div className="flex items-center">
										<span
											className={cn(
												"w-full text-sm font-medium",
												isHighlighted && "text-primary",
											)}
										>
											{candidate.userId}
										</span>
										<AccordionTrigger />
									</div>
									<AccordionContent>{candidate.manifesto}</AccordionContent>
								</AccordionItem>
							</div>
						);
					})}
				</Accordion>
			</div>

			{/* Sticky confirmation bar */}
			<div className="border-t bg-muted pt-4 pb-8 flex items-center justify-between fixed w-full lg:sticky bottom-0">
				<p className="text-sm text-muted-foreground pr-8">{renderSummary()}</p>
				<Button disabled={!canConfirm} onClick={handleConfirm}>
					Confirm vote
				</Button>
			</div>
		</>
	);
}

export { candidates } from "@/data/candidates";
export { VotingMethod } from "@/model/schema";
