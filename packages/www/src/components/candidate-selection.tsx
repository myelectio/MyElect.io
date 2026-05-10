"use client";

import type { VotingMethod } from "@myelect.io/client";
import { useState } from "react";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface Candidate {
	id: string;
	name: string;
	bio: string;
}

interface CandidateSelectionProps {
	candidates: Candidate[];
	votingMethod: VotingMethod;
	onConfirm?: (vote: string | string[]) => void;
	initialSelected?: string;
	initialPreferences?: string[];
}

export function CandidateSelection({
	candidates,
	votingMethod,
	onConfirm,
	initialSelected,
	initialPreferences,
}: CandidateSelectionProps) {
	// Single choice
	const [selected, setSelected] = useState<string | null>(
		initialSelected ?? null,
	);
	// Preferential
	const [preferences, setPreferences] = useState<string[]>(
		initialPreferences ?? [],
	);

	function handleSingleSelect(code: string) {
		setSelected((prev) => (prev === code ? null : code));
	}

	function handlePreferentialPress(code: string) {
		setPreferences((prev) => {
			const idx = prev.indexOf(code);
			if (idx !== -1) return prev.filter((c) => c !== code);
			return [...prev, code];
		});
	}

	function handleConfirm() {
		if (votingMethod === "PLURALITY" && selected) onConfirm?.(selected);
		if (votingMethod === "PREFERENTIAL" && preferences.length > 0)
			onConfirm?.(preferences);
	}

	// Summary bar text
	function renderSummary() {
		if (votingMethod === "PLURALITY") {
			const candidate = candidates.find((c) => c.id === selected);
			return candidate ? (
				<>
					You will cast your vote for{" "}
					<strong className="font-semibold text-foreground">
						{candidate.name}
					</strong>
				</>
			) : (
				"You haven't selected a candidate"
			);
		}

		// Preferential
		if (!preferences[0]) return "Select candidates in your order of preference";
		const first = candidates.find((c) => c.id === preferences[0]);
		const allRanked = preferences.length === candidates.length;
		return (
			<>
				You have ranked{" "}
				<strong className="font-semibold text-foreground">
					{allRanked ? "all" : preferences.length} of {candidates.length}
				</strong>{" "}
				candidates. First preference:{" "}
				<strong className="font-semibold text-foreground">{first?.name}</strong>
			</>
		);
	}

	const canConfirm =
		votingMethod === "PLURALITY" ? !!selected : preferences.length > 0;

	return (
		<>
			<div className="w-full">
				<Accordion className="w-full">
					{candidates.map((candidate) => {
						const isSelected =
							votingMethod === "PLURALITY" && selected === candidate.id;
						const rank =
							votingMethod === "PREFERENTIAL"
								? preferences.indexOf(candidate.id) + 1 || null
								: null;
						const isRanked = rank !== null;
						const isHighlighted = isSelected || isRanked;

						return (
							<div
								key={candidate.id}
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
											? handleSingleSelect(candidate.id)
											: handlePreferentialPress(candidate.id)
									}
									className={cn(
										"mt-3 w-8 h-8 rounded-full border-2 text-xs font-bold flex items-center justify-center shrink-0 transition-colors",
										isHighlighted
											? "bg-primary border-primary text-primary-foreground"
											: "border-muted-foreground/40 text-muted-foreground hover:border-primary hover:text-primary",
									)}
									aria-label={
										votingMethod === "PLURALITY"
											? `Vote for ${candidate.name}`
											: isRanked
												? `Remove preference ${rank} for ${candidate.name}`
												: `Set next preference for ${candidate.name}`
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

								<AccordionItem value={candidate.id} className="w-full my-2">
									<div className="flex items-center">
										<span
											className={cn(
												"w-full text-sm font-medium",
												isHighlighted && "text-primary",
											)}
										>
											{candidate.name}
										</span>
										<AccordionTrigger />
									</div>
									<AccordionContent>{candidate.bio}</AccordionContent>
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
