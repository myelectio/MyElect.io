"use client";

import type { Election, ElectionStatus } from "@myelect.io/client";
import { useState } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ClubElectionCard from "./club-election-card";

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

			{visible.length === 0 ? (
				<p className="text-sm text-muted-foreground">No elections to show.</p>
			) : (
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
					{visible.map((election) => (
						<ClubElectionCard
							key={election.id}
							election={election}
							href={`/elections/${election.id}`}
						/>
					))}
				</div>
			)}
		</div>
	);
}
