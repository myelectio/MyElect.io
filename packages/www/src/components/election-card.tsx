"use client";

import type { Election } from "@myelect.io/client";
import { IconCalendar, IconClock12, IconClockCheck } from "@tabler/icons-react";
import { useQuery } from "@tanstack/react-query";
import { format, formatDistanceToNowStrict } from "date-fns";
import getClientApi from "@/lib/api/client";
import { getClub } from "@/lib/api/endpoints";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import {
	Card,
	CardAction,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "./ui/card";

type ElectionCardProps = {
	election: Election;
};

function formatDate(value: string | null | undefined) {
	if (!value) return null;
	const d = new Date(value);
	if (Number.isNaN(d.getTime())) return null;
	return format(d, "PPP p");
}

function timingLabel(election: Election) {
	const now = new Date();
	const start = election.startedAt ? new Date(election.startedAt) : null;
	const end = election.endedAt ? new Date(election.endedAt) : null;
	if (election.status === "ENDED" && end) {
		return `Ended ${formatDistanceToNowStrict(end, { addSuffix: true })}`;
	}
	if (election.status === "ACTIVE" && end && end.getTime() > now.getTime()) {
		return `Ends in ${formatDistanceToNowStrict(end)}`;
	}
	if (election.status === "PENDING" && start) {
		return `Starts in ${formatDistanceToNowStrict(start)}`;
	}
	return null;
}

export default function ElectionCard({ election }: ElectionCardProps) {
	const { data: club } = useQuery({
		queryKey: ["clubs", election.clubId],
		queryFn: async () => {
			const api = await getClientApi();
			const club = await getClub(api, `${election.clubId}`);
			return club;
		},
	});

	const startLabel = formatDate(election.startedAt);
	const endLabel = formatDate(election.endedAt);
	const timing = timingLabel(election);

	return (
		<Card className="@container/card">
			<CardHeader>
				<div className="flex items-start gap-3">
					<Avatar
						size="lg"
						className="size-20 shrink-0 rounded-md after:rounded-md"
					>
						{club?.logoURL && (
							<AvatarImage
								src={club.logoURL}
								alt={`${club.name} logo`}
								className="rounded-md"
							/>
						)}
						<AvatarFallback className="rounded-md text-base">
							{club?.shortName?.[0] ?? "?"}
						</AvatarFallback>
					</Avatar>
					<div className="flex min-w-0 flex-col gap-1">
						<CardDescription>{club?.name}</CardDescription>
						<CardTitle className="text-xl font-semibold tracking-tight">
							{election.title}
						</CardTitle>
					</div>
				</div>
				<CardAction>
					<Badge variant="outline">
						<IconClockCheck />
						{election.status}
					</Badge>
				</CardAction>
			</CardHeader>
			<CardFooter className="flex-col items-start gap-1.5 text-sm">
				{(startLabel || endLabel) && (
					<div className="line-clamp-1 flex gap-2 font-medium">
						<IconCalendar className="size-4" />
						{startLabel ?? "TBD"} – {endLabel ?? "TBD"}
					</div>
				)}
				{timing && (
					<div className="line-clamp-1 flex gap-2 font-medium">
						<IconClock12 className="size-4" />
						{timing}
					</div>
				)}
			</CardFooter>
		</Card>
	);
}
