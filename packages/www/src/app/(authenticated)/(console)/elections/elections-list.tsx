"use client";

import type { ElectionWithId } from "@myelect.io/client";
import { useMemo, useState } from "react";
import ElectionCard from "@/components/election-card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Election = Omit<ElectionWithId, "canCastVote">;

type Filter = "all" | "ACTIVE" | "PENDING" | "ENDED" | "DRAFT";

const TAB_LABELS: Record<Filter, string> = {
	all: "All",
	ACTIVE: "Active",
	PENDING: "Upcoming",
	ENDED: "Past",
	DRAFT: "Draft",
};

export function ElectionsList({
	elections,
	showDraftTab,
}: {
	elections: Election[];
	showDraftTab: boolean;
}) {
	const [filter, setFilter] = useState<Filter>("all");

	const counts = useMemo(() => {
		const c: Record<Filter, number> = {
			all: elections.length,
			ACTIVE: 0,
			PENDING: 0,
			ENDED: 0,
			DRAFT: 0,
		};
		for (const e of elections) c[e.status]++;
		return c;
	}, [elections]);

	const visible = useMemo(
		() =>
			filter === "all"
				? elections
				: elections.filter((e) => e.status === filter),
		[elections, filter],
	);

	const tabs: Filter[] = showDraftTab
		? ["all", "ACTIVE", "PENDING", "ENDED", "DRAFT"]
		: ["all", "ACTIVE", "PENDING", "ENDED"];

	return (
		<div className="flex flex-col gap-y-4">
			<Tabs value={filter} onValueChange={(v) => setFilter(v as Filter)}>
				<TabsList>
					{tabs.map((t) => (
						<TabsTrigger key={t} value={t}>
							{TAB_LABELS[t]}{" "}
							<span className="ml-1 text-xs opacity-60">{counts[t]}</span>
						</TabsTrigger>
					))}
				</TabsList>
			</Tabs>
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
				{visible.length === 0 ? (
					<p className="text-sm text-muted-foreground">
						No elections in this category.
					</p>
				) : (
					visible.map((election) => (
						<ElectionCard
							key={election.id}
							election={election}
							href={`/elections/${election.id}`}
						/>
					))
				)}
			</div>
		</div>
	);
}
