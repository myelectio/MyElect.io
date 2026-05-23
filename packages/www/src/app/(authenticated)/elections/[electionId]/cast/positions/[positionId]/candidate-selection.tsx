"use client";

import type {
	ElectionCandidateWithId,
	ElectionPositionId,
	UserId,
	VotingMethod,
} from "@myelect.io/client";
import { IconArrowRight, IconFileCheck } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { useAnswer } from "../../form";

export interface CandidateSelectionProps {
	positionId: ElectionPositionId;
	candidates: ElectionCandidateWithId[];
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

	const existingForPosition = answers
		.filter((a) => a.positionId === positionId)
		.map((a) => a.candidateId);

	const [selected, setSelected] = useState<UserId[]>(existingForPosition);

	// Sync when context changes (e.g. navigating back)
	useEffect(() => {
		const current = answers
			.filter((a) => a.positionId === positionId)
			.map((a) => a.candidateId);
		setSelected(current);
	}, [positionId, answers]);

	function handleSingleSelect(id: UserId) {
		setSelected((prev) => (prev.includes(id) ? [] : [id]));
	}

	function handlePreferentialPress(id: UserId) {
		setSelected((prev) =>
			prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id],
		);
	}

	function handleConfirm() {
		if (!selected.length) return;
		setPositionAnswers(positionId, selected);
		router.push(nextHref);
	}

	function renderSummary() {
		if (votingMethod === "PLURALITY") {
			const candidate = candidates.find((c) => c.userId === selected[0]);
			if (!candidate) return "You haven't selected a candidate";
			return (
				<>
					You will cast your vote for{" "}
					<strong className="font-semibold text-foreground">
						{candidate.user.firstName} {candidate.user.lastName}
					</strong>
				</>
			);
		}

		if (votingMethod === "PREFERENTIAL") {
			if (!selected.length)
				return "Select candidates in your order of preference";
			const allRanked = selected.length === candidates.length;
			return (
				<>
					You have ranked{" "}
					<strong className="font-semibold text-foreground">
						{allRanked ? "all" : selected.length} of {candidates.length}
					</strong>{" "}
					candidates.
				</>
			);
		}

		return void (votingMethod satisfies never);
	}

	const canConfirm = !!selected.length;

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
											? `Vote for ${candidate.user.firstName} ${candidate.user.lastName}`
											: isRanked
												? `Remove preference ${rank} for ${candidate.user.firstName} ${candidate.user.lastName}`
												: `Set next preference for ${candidate.user.firstName} ${candidate.user.lastName}`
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
											{candidate.user.firstName} {candidate.user.lastName}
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
			<div className="bg-muted px-4 lg:px-0 fixed w-full lg:sticky bottom-0">
				<Separator />
				<div className=" flex items-center justify-between py-6">
					<p className="text-sm text-muted-foreground pr-8">
						{renderSummary()}
					</p>
					<Button disabled={!canConfirm} onClick={handleConfirm}>
						{positionIndex + 1 < totalPositions ? (
							<>
								<IconArrowRight />
								Next
							</>
						) : (
							<>
								<IconFileCheck />
								Review
							</>
						)}
					</Button>
				</div>
			</div>
		</>
	);
}
