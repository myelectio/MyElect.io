"use client";

import type { Election } from "@myelect.io/client";
import { IconCalendar, IconClock12 } from "@tabler/icons-react";
import Link from "next/link";
import ElectionStatusBadge from "@/components/election-status-badge";
import {
	Card,
	CardAction,
	CardFooter,
	CardHeader,
	type CardProps,
	CardTitle,
} from "@/components/ui/card";

type ElectionCardProps = CardProps & {
	election: Pick<
		Election,
		"clubId" | "title" | "status" | "startedAt" | "endedAt"
	>;
	href?: string;
};

export default function ClubElectionCard({
	election,
	href,
	...props
}: ElectionCardProps) {
	return (
		<Card className="@container/card relative" {...props}>
			{href && (
				<Link
					href={href}
					aria-label={`View ${election.title}`}
					className="absolute inset-0 z-0 rounded-[inherit]"
				/>
			)}
			<CardHeader>
				<div className="flex items-start gap-3">
					<div className="flex min-w-0 flex-col gap-1">
						<CardTitle className="text-xl font-semibold tracking-tight">
							{election.title}
						</CardTitle>
					</div>
				</div>
				<CardAction>
					<ElectionStatusBadge status={election.status} />
				</CardAction>
			</CardHeader>
			<CardFooter className="flex-col items-start gap-1.5 text-sm mt-auto">
				<div className="line-clamp-1 flex gap-2 font-medium">
					<IconCalendar className="size-4" />
					{!election.startedAt && !election.endedAt ? (
						"Undefined"
					) : (
						<ul>
							<li>
								Opens on{" "}
								{new Date(election.startedAt ?? "").toLocaleString("en-AU", {
									dateStyle: "full",
									timeStyle: "short",
								})}
							</li>
							<li>
								Closes on{" "}
								{new Date(election.endedAt ?? "").toLocaleString("en-AU", {
									dateStyle: "full",
									timeStyle: "short",
								})}
							</li>
						</ul>
					)}
				</div>
				<div className="line-clamp-1 flex gap-2 font-medium">
					<IconClock12 className="size-4" />
					{(() => {
						if (election.status === "ENDED") return "Closed";
						if (!election.startedAt && !election.endedAt) return "Undefined";
						const ref =
							election.status === "PENDING"
								? new Date(election.startedAt ?? "").getTime()
								: new Date(election.endedAt ?? "").getTime();
						const ms = ref - Date.now();
						const days = Math.floor(ms / 86400000);
						const hours = Math.floor((ms % 86400000) / 3600000);
						const minutes = Math.floor((ms % 3600000) / 60000);
						const seconds = Math.floor((ms % 60000) / 1000);
						const p = (n: number, unit: string) =>
							`${n} ${unit}${n === 1 ? "" : "s"}`;
						let label: string;
						if (days > 0) label = p(days, "day");
						else if (hours > 0) label = p(hours, "hour");
						else if (minutes > 0) label = p(minutes, "minute");
						else label = p(seconds, "second");
						return election.status === "PENDING"
							? `Opens in ${label}`
							: `${label} remaining`;
					})()}
				</div>
			</CardFooter>
		</Card>
	);
}
