"use client";

import type { Election, ElectionStatus } from "@myelect.io/client";
import { AnimatePresence } from "motion/react";
import { useState } from "react";
import ElectionCard from "@/components/election-card";
import { MotionDiv } from "@/components/motion";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Filter = "ALL" | ElectionStatus;

const filters: { value: Filter; label: string }[] = [
	{ value: "ALL", label: "All" },
	{ value: "ACTIVE", label: "Ongoing" },
	{ value: "PENDING", label: "Upcoming" },
	{ value: "ENDED", label: "Past" },
];

type Props = {
	elections: Omit<Election, "canCastVote">[];
};

export function ClubElectionsList({ elections }: Props) {
	const [filter, setFilter] = useState<Filter>("ALL");

	const visible =
		filter === "ALL" ? elections : elections.filter((e) => e.status === filter);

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
			<div className="flex flex-col gap-y-4">
				<AnimatePresence mode="popLayout">
					{visible.map((election) => (
						<ElectionCard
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
