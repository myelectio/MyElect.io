"use client";

import type { Election } from "@myelect.io/client";
import { IconCalendar, IconClock12, IconClockCheck } from "@tabler/icons-react";
import { useQuery } from "@tanstack/react-query";
import getClientApi from "@/lib/api/client";
import { getClub } from "@/lib/api/endpoints";
import { getElectionStatus } from "@/lib/elections";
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

export default function ElectionCard({ election }: ElectionCardProps) {
	const { data: club } = useQuery({
		queryKey: ["clubs", election.clubId],
		queryFn: async () => {
			const api = await getClientApi();
			const club = await getClub(api, `${election.clubId}`);
			return club;
		},
	});

	const status = getElectionStatus(election);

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
						{status}
					</Badge>
				</CardAction>
			</CardHeader>
			<CardFooter className="flex-col items-start gap-1.5 text-sm">
				<div className="line-clamp-1 flex gap-2 font-medium">
					<IconCalendar className="size-4" />
					{new Date(election.startedAt ?? "").toLocaleString(undefined, {
						dateStyle: "full",
						timeStyle: "short",
					})}
					{" to "}
					{new Date(election.endedAt ?? "").toLocaleString(undefined, {
						dateStyle: "full",
						timeStyle: "short",
					})}
				</div>
				<div className="line-clamp-1 flex gap-2 font-medium">
					<IconClock12 className="size-4" />
					{(() => {
						if (status === "ENDED") return "Closed";
						const ref =
							status === "PENDING"
								? new Date(election.startedAt ?? "").getTime()
								: new Date(election.endedAt ?? "").getTime();
						const ms = ref - Date.now();
						const days = Math.floor(ms / 86400000);
						const hours = Math.floor((ms % 86400000) / 3600000);
						const minutes = Math.floor((ms % 3600000) / 60000);
						const seconds = Math.floor((ms % 60000) / 1000);
						if (days > 0)
							return status === "PENDING"
								? `Opens in ${days} days`
								: `${days} days remaining`;
						if (hours > 0)
							return status === "PENDING"
								? `Opens in ${hours} hours`
								: `${hours} hours remaining`;
						if (minutes > 0)
							return status === "PENDING"
								? `Opens in ${minutes} minutes`
								: `${minutes} minutes remaining`;
						return status === "PENDING"
							? `Opens in ${seconds} seconds`
							: `${seconds} seconds remaining`;
					})()}
				</div>
			</CardFooter>
		</Card>
	);
}
