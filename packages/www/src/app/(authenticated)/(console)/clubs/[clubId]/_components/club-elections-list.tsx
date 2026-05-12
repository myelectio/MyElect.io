"use client";

import type { Election, ElectionStatus } from "@myelect.io/client";
import Link from "next/link";
import { useState } from "react";
import ElectionCard from "@/components/election-card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Filter = "ALL" | ElectionStatus;

const filters: { value: Filter; label: string }[] = [
	{ value: "ALL", label: "All" },
	{ value: "ACTIVE", label: "Ongoing" },
	{ value: "PENDING", label: "Upcoming" },
	{ value: "ENDED", label: "Past" },
];

type Props = {
	elections: Election[];
};

export function ClubElectionsList({ elections }: Props) {
	const [filter, setFilter] = useState<Filter>("ALL");

	const visible =
		filter === "ALL"
			? elections
			: elections.filter((e) => e.status === filter);

	return (
		<div className="flex flex-col gap-y-4">
			<Tabs value={filter} onValueChange={(value) => setFilter(value as Filter)}>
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
				<div className="flex flex-col gap-y-2">
					{visible.map((election) =>
						election.status === "ENDED" ? (
							<Link
								key={election.id}
								href={`/elections/${election.id}/result`}
							>
								<ElectionCard election={election} />
							</Link>
						) : (
							<Link key={election.id} href={`/elections/${election.id}`}>
								<ElectionCard election={election} />
							</Link>
						),
					)}
				</div>
			)}
		</div>
	);
}