"use client";

import type { Election } from "@myelect.io/client";
import { IconCalendar, IconClock12, IconClockCheck } from "@tabler/icons-react";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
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
	election: Pick<
		Election,
		"clubId" | "title" | "status" | "startedAt" | "endedAt"
	>;
	href?: string;
};

export default function ElectionCard({ election, href }: ElectionCardProps) {
	const { data: club } = useQuery({
		queryKey: ["clubs", election.clubId],
		queryFn: async () => {
			const api = await getClientApi();
			const club = await getClub(api, `${election.clubId}`);
			return club;
		},
	});

	return (
		<Card className="@container/card relative">
			{href && (
				<Link
					href={href}
					aria-label={`View ${election.title}`}
					className="absolute inset-0 z-0 rounded-[inherit]"
				/>
			)}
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
						<CardDescription>
							<Link
								href={`/clubs/${election.clubId}`}
								className="relative z-10 hover:underline"
							>
								{club?.name}
							</Link>
						</CardDescription>
						<CardTitle className="text-xl font-semibold tracking-tight">
							{election.title}
						</CardTitle>
					</div>
				</div>
				<CardAction>
					{election.status === "ACTIVE" ? (
						<Badge className="bg-blue-100 text-blue-700">
							<IconClockCheck />
							Active
						</Badge>
					) : election.status === "PENDING" ? (
						<Badge className="bg-yellow-100 text-yellow-700">
							<IconClockCheck />
							Pending
						</Badge>
					) : (
						<Badge className="bg-gray-100 text-gray-700">
							<IconClockCheck />
							Ended
						</Badge>
					)}
				</CardAction>
			</CardHeader>
			<CardFooter className="flex-col items-start gap-1.5 text-sm mt-auto">
				<div className="line-clamp-1 flex gap-2 font-medium">
					<IconCalendar className="size-4" />
					{new Date(election.startedAt ?? "").toLocaleString("en-AU", {
						dateStyle: "full",
						timeStyle: "short",
					})}
					{" to "}
					{new Date(election.endedAt ?? "").toLocaleString("en-AU", {
						dateStyle: "full",
						timeStyle: "short",
					})}
				</div>
				<div className="line-clamp-1 flex gap-2 font-medium">
					<IconClock12 className="size-4" />
					{(() => {
						if (election.status === "ENDED") return "Closed";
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
