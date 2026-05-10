"use client";

import type { Election } from "@myelect.io/client";
import { IconCalendar, IconClock12, IconClockCheck } from "@tabler/icons-react";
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
import getClientApi from "@/lib/api/client";
import { notFound } from "next/navigation";
import { useQuery } from "@tanstack/react-query";

type ElectionCardProps = {
	election: Election;
};

export default function ElectionCard({ election }: ElectionCardProps) {
	const { data: club } = useQuery({
		queryKey: ["clubs", election.clubId],
		queryFn: async () => {
			const api = await getClientApi();
			const club = await api.clubs[":clubId"]
				.$get({ param: { clubId: `${election.clubId}` } })
				.then((response) =>
					response.status === 200 ? response.json() : notFound(),
				);
			return club;
		},
	});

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
				<div className="line-clamp-1 flex gap-2 font-medium">
					<IconCalendar className="size-4" />
					{election.startedAt}&endash;{election.endedAt}
				</div>
				<div className="line-clamp-1 flex gap-2 font-medium">
					<IconClock12 className="size-4" />
					%VOTING_ENDS_IN%
				</div>
			</CardFooter>
		</Card>
	);
}
