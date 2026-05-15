"use client";

import type { ElectionCandidate, VotingMethod } from "@myelect.io/client";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { cn, shuffle } from "@/lib/utils";
import { useAnswer } from "../../form";

type CandidateWithName = ElectionCandidate & { name: string };
type CandidateId = ElectionCandidate["userId"];

interface CandidateSelectionProps {
	positionId: number;
	candidates: CandidateWithName[];
	votingMethod: VotingMethod;
	nextHref: string;
	positionIndex: number;
	totalPositions: number;
}

export function CandidateSelection({
	positionId,
	candidates,
	votingMethod,
	nextHref,
	positionIndex,
	totalPositions,
}: CandidateSelectionProps) {
	const router = useRouter();
	const { answers, setPositionAnswers } = useAnswer();

	const shuffledCandidates = useMemo(
		() => shuffle(Array.from(candidates)),
		[candidates],
	);

	const existingForPosition = answers
		.filter((a) => a.positionId === positionId)
		.map((a) => a.candidateId as CandidateId);

	const [selected, setSelected] = useState<CandidateId[]>(existingForPosition);

	// Sync when context changes (e.g. navigating back)
	useEffect(() => {
		const current = answers
			.filter((a) => a.positionId === positionId)
			.map((a) => a.candidateId as CandidateId);
		setSelected(current);
	}, [positionId, answers]);

	function handleSingleSelect(id: CandidateId) {
		setSelected((prev) => (prev.includes(id) ? [] : [id]));
	}

	function handlePreferentialPress(id: CandidateId) {
		setSelected((prev) =>
			prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id],
		);
	}

	function handleConfirm() {
		if (!selected.length) return;
		setPositionAnswers(positionId, selected as number[]);
		router.push(nextHref);
	}

	function renderSummary() {
		if (votingMethod === "PLURALITY") {
			const candidate = candidates.find((c) => c.userId === selected[0]);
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
				<strong className="font-semibold text-foreground">{first?.name}</strong>
			</>
		);
	}

	const canConfirm = !!selected.length;

	return (
		<>
			<div className="w-full">
				<Accordion className="w-full">
					{shuffledCandidates.map((candidate) => {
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
											? `Vote for ${candidate.name}`
											: isRanked
												? `Remove preference ${rank} for ${candidate.name}`
												: `Set next preference for ${candidate.name}`
									}
								>
									{votingMethod === "PLURALITY" ? (
										isSelected ? (
											<span className="w-2 h-2 rounded-full bg-white block" />
										) : null
									) : isRanked ? (
										rank
									) : null}
								</button>

								<AccordionItem
									value={`${candidate.userId}`}
									className="w-full my-2"
								>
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
									<AccordionContent>{candidate.manifesto}</AccordionContent>
								</AccordionItem>
							</div>
						);
					})}
				</Accordion>
			</div>

			<div className="border-t bg-muted pt-4 pb-8 flex items-center justify-between fixed w-full lg:sticky bottom-0">
				<p className="text-sm text-muted-foreground pr-8">{renderSummary()}</p>
				<Button disabled={!canConfirm} onClick={handleConfirm}>
					{positionIndex + 1 < totalPositions ? "Next" : "Review"}
				</Button>
			</div>
		</>
	);
}
