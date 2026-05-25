"use client";

import type { ElectionStatus, ElectionWithId } from "@myelect.io/client";
import { AnimatePresence } from "motion/react";
import { useMemo, useState } from "react";
import { MotionDiv } from "@/components/motion";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ClubElectionCard from "./club-election-card";

type Filter = "ALL" | ElectionStatus;

const baseFilters: { value: Filter; label: string }[] = [
	{ value: "ALL", label: "All" },
	{ value: "ACTIVE", label: "Ongoing" },
	{ value: "PENDING", label: "Upcoming" },
	{ value: "ENDED", label: "Past" },
];

const STATUS_ORDER: Record<ElectionStatus, number> = {
	ACTIVE: 0,
	PENDING: 1,
	ENDED: 2,
	DRAFT: 3,
};

type Props = {
	elections: Omit<ElectionWithId, "canCastVote">[];
	showDraftTab?: boolean;
};

export function ClubElectionsList({ elections, showDraftTab }: Props) {
	const filters = showDraftTab
		? [...baseFilters, { value: "DRAFT" as Filter, label: "Draft" }]
		: baseFilters;
	const [filter, setFilter] = useState<Filter>("ALL");

	const sorted = useMemo(
		() =>
			[...elections].sort(
				(a, b) => STATUS_ORDER[a.status] - STATUS_ORDER[b.status],
			),
		[elections],
	);

	const visible =
		filter === "ALL" ? sorted : sorted.filter((e) => e.status === filter);

	return (
		<div className="flex flex-col gap-y-4">
			<Tabs
				value={filter}
				onValueChange={(value) => setFilter(value as Filter)}
			>
				<TabsList>
					{filters.map((f) => (
						<TabsTrigger key={f.value} value={f.value}>
							{f.label}
						</TabsTrigger>
					))}
				</TabsList>
			</Tabs>

			{!visible.length && (
				<p className="text-sm text-muted-foreground">No elections to show.</p>
			)}
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
				<AnimatePresence mode="popLayout">
					{visible.map((election) => (
						<ClubElectionCard
							key={election.id}
							election={election}
							href={`/elections/${election.id}`}
							render={
								<MotionDiv
									layout
									initial={{ opacity: 0 }}
									animate={{ opacity: 1 }}
									exit={{ opacity: 0 }}
								/>
							}
						/>
					))}
				</AnimatePresence>
			</div>
		</div>
	);
}
