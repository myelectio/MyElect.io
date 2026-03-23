"use client";

import { useState } from "react";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { candidates } from "@/data/candidates";
import { cn } from "@/lib/utils";
import { VotingMethod } from "@/model/schema";

interface CandidateSelectionProps {
	votingMethod: VotingMethod;
	onConfirm?: (vote: string | string[]) => void;
	initialSelected?: string;
	initialPreferences?: string[];
}

export function CandidateSelection({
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
		if (votingMethod === VotingMethod.Plurality && selected)
			onConfirm?.(selected);
		if (votingMethod === VotingMethod.Preferential && preferences.length > 0)
			onConfirm?.(preferences);
	}

	// Summary bar text
	function renderSummary() {
		if (votingMethod === VotingMethod.Plurality) {
			const candidate = candidates.find((c) => c.code === selected);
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
		if (preferences.length === 0)
			return "Select candidates in your order of preference";
		const first = candidates.find((c) => c.code === preferences[0])!;
		const allRanked = preferences.length === candidates.length;
		return (
			<>
				You have ranked{" "}
				<strong className="font-semibold text-foreground">
					{allRanked ? "all" : preferences.length} of {candidates.length}
				</strong>{" "}
				candidates. First preference:{" "}
				<strong className="font-semibold text-foreground">{first.name}</strong>
			</>
		);
	}

	const canConfirm =
		votingMethod === VotingMethod.Plurality
			? !!selected
			: preferences.length > 0;

	return (
		<>
			<div className="w-full">
				<Accordion className="w-full">
					{candidates.map((candidate) => {
						const isSelected =
							votingMethod === VotingMethod.Plurality &&
							selected === candidate.code;
						const rank =
							votingMethod === VotingMethod.Preferential
								? preferences.indexOf(candidate.code) + 1 || null
								: null;
						const isRanked = rank !== null;
						const isHighlighted = isSelected || isRanked;

						return (
							<div
								key={candidate.code}
								className={cn(
									"px-4 mb-4 last:mb-0 rounded-lg border bg-card flex items-start gap-4",
									isHighlighted && "border-primary",
								)}
							>
								{/* Single: radio-style circle | Preferential: rank number button */}
								<button
									type="button"
									onClick={() =>
										votingMethod === VotingMethod.Plurality
											? handleSingleSelect(candidate.code)
											: handlePreferentialPress(candidate.code)
									}
									className={cn(
										"mt-3 w-8 h-8 rounded-full border-2 text-xs font-bold flex items-center justify-center shrink-0 transition-colors",
										isHighlighted
											? "bg-primary border-primary text-primary-foreground"
											: "border-muted-foreground/40 text-muted-foreground hover:border-primary hover:text-primary",
									)}
									aria-label={
										votingMethod === VotingMethod.Plurality
											? `Vote for ${candidate.name}`
											: isRanked
												? `Remove preference ${rank} for ${candidate.name}`
												: `Set next preference for ${candidate.name}`
									}
								>
									{/* Single: dot when selected | Preferential: rank number */}
									{votingMethod === VotingMethod.Plurality ? (
										isSelected ? (
											<span className="w-2 h-2 rounded-full bg-white block" />
										) : null
									) : isRanked ? (
										rank
									) : null}
								</button>

								<AccordionItem value={candidate.code} className="w-full my-2">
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
