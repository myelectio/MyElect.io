"use client";

import { useState } from "react";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const candidates = [
	{
		code: "1",
		name: "Sarah Chen",
		bio: "Hey my name is Sarah and I'm a third-year Law & Commerce student passionate about student welfare and academic reform. As a President I will extend library hours to 24/7 during exam periods, introduce a student mental health emergency fund, and negotiate better public transport discounts for students.",
	},
	{
		code: "2",
		name: "James Okafor",
		bio: "Second-year Engineering student and current Faculty Representative focused on campus infrastructure. I will expand on-campus bike storage and cycling paths, increase accessibility across all campus buildings, and create more quiet study spaces in high-traffic areas.",
	},
	{
		code: "3",
		name: "Priya Nair",
		bio: "I'm a fourth-year Education student with strong ties to the international student community. I would like to establish a dedicated international student support office, improve orientation programs for first-year students, and launch peer mentoring across all faculties.",
	},
	{
		code: "4",
		name: "Liam Nguyen",
		bio: "Third-year IT student and hackathon organiser advocating for better digital infrastructure. I want to upgrade campus Wi-Fi to handle peak loads, create a student tech lending library, and build a centralised student portal for all services.",
	},
	{
		code: "5",
		name: "Amara Diallo",
		bio: "Second-year Arts student and activist focused on sustainability and student voice. I would like to make all campus events carbon-neutral by 2026, introduce a student referendum system for key decisions, and partner with local businesses for student discounts.",
	},
	{
		code: "6",
		name: "Tom Whitfield",
		bio: "Third-year Business student and entrepreneur focused on employability and career outcomes. I want to expand the careers fair to include more local SMEs, create paid internship pathways within the university, and launch a student startup incubator on campus.",
	},
	{
		code: "7",
		name: "Maya Patel",
		bio: "Fourth-year Psychology student and mental health advocate. I want to double the number of on-campus counsellors, introduce mandatory mental health days, and create peer support networks in every faculty.",
	},
	{
		code: "8",
		name: "Ethan Park",
		bio: "Third-year Media & Communications student and student newspaper editor. I will push for greater transparency in university spending, establish a student ombudsman office, and improve communication between the administration and students.",
	},
	{
		code: "9",
		name: "Fatima Al-Hassan",
		bio: "Second-year Global Studies student passionate about inclusion and diversity. I will launch a cultural exchange program, create safe spaces for minority student groups, and introduce unconscious bias training for all faculty staff.",
	},
	{
		code: "10",
		name: "Daniel Russo",
		bio: "Third-year Economics student focused on student financial wellbeing. I will advocate for an emergency student hardship fund, push for a textbook subsidy scheme, and negotiate reduced fees for postgraduate students.",
	},
	{
		code: "11",
		name: "Chloe Tanaka",
		bio: "Fourth-year Science student and sustainability officer. I will transition all campus cafeterias to zero-waste operations, install more EV charging stations on campus, and push for a student-led sustainability committee with real budget authority.",
	},
	{
		code: "12",
		name: "Marcus Webb",
		bio: "Second-year Sports Science student and varsity athletics captain. I will lobby for extended sports facility hours, introduce free fitness classes for all students, and create an intramural sports league across all campuses.",
	},
];

type VotingMethod = "single" | "preferential";

interface CandidateSelectionProps {
	votingMethod: VotingMethod;
	onConfirm?: (vote: string | string[]) => void;
}

export function CandidateSelection({
	votingMethod,
	onConfirm,
}: CandidateSelectionProps) {
	// Single choice
	const [selected, setSelected] = useState<string | null>(null);
	// Preferential
	const [preferences, setPreferences] = useState<string[]>([]);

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
		if (votingMethod === "single" && selected) onConfirm?.(selected);
		if (votingMethod === "preferential" && preferences.length > 0)
			onConfirm?.(preferences);
	}

	// Summary bar text
	function renderSummary() {
		if (votingMethod === "single") {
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
		const first = candidates.find((c) => c.code === preferences[0]);
		const allRanked = preferences.length === candidates.length;
		if (!first) throw new Error();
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
		votingMethod === "single" ? !!selected : preferences.length > 0;

	return (
		<>
			<div className="w-full">
				<Accordion className="w-full">
					{candidates.map((candidate) => {
						const isSelected =
							votingMethod === "single" && selected === candidate.code;
						const rank =
							votingMethod === "preferential"
								? preferences.indexOf(candidate.code) + 1 || null
								: null;
						const isRanked = rank !== null;
						const isHighlighted = isSelected || isRanked;

						return (
							<div
								key={candidate.code}
								className={cn(
									"px-4 mb-4 last:mb-0 rounded-lg border bg-white flex items-start gap-4",
									isHighlighted && "border-primary",
								)}
							>
								{/* Single: radio-style circle | Preferential: rank number button */}
								<button
									type="button"
									onClick={() =>
										votingMethod === "single"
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
										votingMethod === "single"
											? `Vote for ${candidate.name}`
											: isRanked
												? `Remove preference ${rank} for ${candidate.name}`
												: `Set next preference for ${candidate.name}`
									}
								>
									{/* Single: dot when selected | Preferential: rank number */}
									{votingMethod === "single" ? (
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

export { candidates, type VotingMethod };
