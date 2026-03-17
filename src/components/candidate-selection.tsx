"use client";

import {
	closestCenter,
	DndContext,
	type DragEndEvent,
	KeyboardSensor,
	PointerSensor,
	useSensor,
	useSensors,
} from "@dnd-kit/core";
import {
	arrayMove,
	SortableContext,
	sortableKeyboardCoordinates,
	useSortable,
	verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { IconGripVertical } from "@tabler/icons-react";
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

interface SortableCandidateRowProps {
	code: string;
	name: string;
	bio: string;
	rank: number | null;
	included: boolean;
	onToggle: (code: string) => void;
}

function SortableCandidateRow({
	code,
	name,
	bio,
	rank,
	included,
	onToggle,
}: SortableCandidateRowProps) {
	const {
		attributes,
		listeners,
		setNodeRef,
		transform,
		transition,
		isDragging,
	} = useSortable({ id: code, disabled: !included });

	const style = {
		transform: CSS.Transform.toString(transform),
		transition,
	};

	return (
		<div
			ref={setNodeRef}
			style={style}
			className={cn(
				"mx-8 mt-4 first:mt-0 rounded-lg border bg-white flex items-center gap-2 pr-4",
				included && "border-primary",
				isDragging && "opacity-50 shadow-lg z-50",
			)}
		>
			{/* Drag handle - only active when included */}
			<div
				className={cn(
					"pl-3 py-4 shrink-0 touch-none",
					included
						? "text-muted-foreground hover:text-foreground cursor-grab active:cursor-grabbing"
						: "text-muted-foreground/20 cursor-default",
				)}
				{...(included ? { ...attributes, ...listeners } : {})}
			>
				<IconGripVertical size={16} />
			</div>

			{/* Toggle button — shows rank when included, empty circle when not */}
			<button
				type="button"
				onClick={() => onToggle(code)}
				className={cn(
					"w-7 h-7 rounded-full border-2 text-xs font-bold flex items-center justify-center shrink-0 transition-colors",
					included
						? "bg-primary border-primary text-primary-foreground"
						: "border-muted-foreground/40 text-muted-foreground hover:border-primary hover:text-primary",
				)}
				aria-label={
					included
						? `Remove ${name} from preferences`
						: `Include ${name} in preferences`
				}
			>
				{included ? rank : null}
			</button>

			{/* Accordion */}
			<Accordion className="w-full">
				<AccordionItem value={code} className="w-full my-1 border-none">
					<div className="flex items-center">
						<span
							className={cn(
								"w-full text-sm font-medium",
								included ? "text-primary" : "text-muted-foreground",
							)}
						>
							{name}
						</span>
						<AccordionTrigger />
					</div>
					<AccordionContent>{bio}</AccordionContent>
				</AccordionItem>
			</Accordion>
		</div>
	);
}

export function CandidateSelection({
	votingMethod,
	onConfirm,
}: CandidateSelectionProps) {
	const [selected, setSelected] = useState<string | null>(null);

	// `order` is the full list: included ones float to top, excluded sink to bottom
	const [order, setOrder] = useState<string[]>(candidates.map((c) => c.code));
	const [included, setIncluded] = useState<Set<string>>(new Set());

	const sensors = useSensors(
		useSensor(PointerSensor),
		useSensor(KeyboardSensor, {
			coordinateGetter: sortableKeyboardCoordinates,
		}),
	);

	function handleDragEnd(event: DragEndEvent) {
		const { active, over } = event;
		if (!over || active.id === over.id) return;

		setOrder((prev) => {
			const oldIndex = prev.indexOf(active.id as string);
			const newIndex = prev.indexOf(over.id as string);
			// Prevent dragging into the excluded section
			const includedCodes = prev.filter((c) => included.has(c));
			const lastIncludedCode = includedCodes.at(-1);
			if (!lastIncludedCode) throw new Error();
			const lastIncludedIndex = prev.indexOf(lastIncludedCode);
			if (newIndex > lastIncludedIndex) return prev;
			return arrayMove(prev, oldIndex, newIndex);
		});
	}

	function handleToggle(code: string) {
		setIncluded((prev) => {
			const next = new Set(prev);
			if (next.has(code)) {
				// Remove — sink to bottom of list
				next.delete(code);
				setOrder((prevOrder) => {
					const without = prevOrder.filter((c) => c !== code);
					return [...without, code];
				});
			} else {
				// Add — float to just after last included candidate
				next.add(code);
				setOrder((prevOrder) => {
					const without = prevOrder.filter((c) => c !== code);
					const insertAt = without.filter((c) => next.has(c)).length;
					const result = [...without];
					result.splice(insertAt, 0, code);
					return result;
				});
			}
			return next;
		});
	}

	function handleSingleSelect(code: string) {
		setSelected((prev) => (prev === code ? null : code));
	}

	function handleConfirm() {
		if (votingMethod === "single" && selected) {
			onConfirm?.(selected);
		}
		if (votingMethod === "preferential" && included.size > 0) {
			onConfirm?.(order.filter((code) => included.has(code)));
		}
	}

	function getRank(code: string): number {
		const includedInOrder = order.filter((c) => included.has(c));
		return includedInOrder.indexOf(code) + 1;
	}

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

		if (included.size === 0)
			return "Select candidates in your order of preference";
		const firstCode = order.find((c) => included.has(c));
		const first = candidates.find((c) => c.code === firstCode);
		const allRanked = included.size === candidates.length;
		return (
			<>
				You have ranked{" "}
				<strong className="font-semibold text-foreground">
					{allRanked ? "all" : included.size} of {candidates.length}
				</strong>{" "}
				candidates. First preference:{" "}
				<strong className="font-semibold text-foreground">{first?.name}</strong>
			</>
		);
	}

	const canConfirm = votingMethod === "single" ? !!selected : included.size > 0;

	return (
		<>
			<div className="flex flex-col mt-8 items-center mb-24 lg:mb-4 lg:min-h-screen">
				<div className="w-full">
					{votingMethod === "preferential" ? (
						<DndContext
							sensors={sensors}
							collisionDetection={closestCenter}
							onDragEnd={handleDragEnd}
						>
							<SortableContext
								items={order}
								strategy={verticalListSortingStrategy}
							>
								{order.map((code) => {
									const candidate = candidates.find((c) => c.code === code);
									if (!candidate) throw new Error();
									const isIncluded = included.has(code);
									return (
										<SortableCandidateRow
											key={code}
											code={code}
											name={candidate.name}
											bio={candidate.bio}
											rank={isIncluded ? getRank(code) : null}
											included={isIncluded}
											onToggle={handleToggle}
										/>
									);
								})}
							</SortableContext>
						</DndContext>
					) : (
						<Accordion className="w-full">
							{candidates.map((candidate) => {
								const isSelected = selected === candidate.code;
								return (
									<div
										key={candidate.code}
										className={cn(
											"px-4 mt-4 first:mt-0 rounded-lg border bg-white flex items-center gap-3",
											isSelected && "border-primary",
										)}
									>
										<button
											type="button"
											onClick={() => handleSingleSelect(candidate.code)}
											className={cn(
												"w-7 h-7 rounded-full border-2 text-xs font-bold flex items-center justify-center shrink-0 transition-colors",
												isSelected
													? "bg-primary border-primary text-primary-foreground"
													: "border-muted-foreground/40 text-muted-foreground hover:border-primary hover:text-primary",
											)}
											aria-label={`Vote for ${candidate.name}`}
										>
											{isSelected && (
												<span className="w-2 h-2 rounded-full bg-white block" />
											)}
										</button>
										<AccordionItem
											value={candidate.code}
											className="w-full my-2"
										>
											<div className="flex items-center">
												<span
													className={cn(
														"w-full text-sm font-medium",
														isSelected && "text-primary",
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
					)}
				</div>
			</div>
			<div className="border-t bg-muted pt-4 pb-8 px-8 flex items-center justify-between fixed inset-x-0 lg:sticky bottom-0">
				<p className="text-sm text-muted-foreground">{renderSummary()}</p>
				<Button disabled={!canConfirm} onClick={handleConfirm}>
					Confirm vote
				</Button>
			</div>
		</>
	);
}

export { candidates, type VotingMethod };
