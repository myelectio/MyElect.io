"use client";

import type { Election } from "@myelect.io/client";
import { IconCalendar, IconClock12 } from "@tabler/icons-react";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
	Card,
	CardContent,
	CardFooter,
	type CardProps,
} from "@/components/ui/card";
import getClientApi from "@/lib/api/client";
import { getClub } from "@/lib/api/endpoints";

type ElectionCardProps = CardProps & {
	election: Pick<
		Election,
		"clubId" | "title" | "status" | "startedAt" | "endedAt" | "description"
	>;
	href?: string;
};

export default function ElectionInformation({
	election,
	href,
	...props
}: ElectionCardProps) {
	const { data: club } = useQuery({
		queryKey: ["clubs", election.clubId],
		queryFn: async () => {
			const api = await getClientApi();
			const club = await getClub(api, `${election.clubId}`);
			return club;
		},
	});

	return (
		<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
			<div className="flex flex-col gap-4">
				<h3 className="text-xl font-semibold tracking-tight">
					Election Information
				</h3>
				<Card className="@container/card relative" {...props}>
					<CardContent>{election.description}</CardContent>
					<CardFooter className="flex flex-wrap items-center gap-2">
						<p className="font-medium">Organised by:</p>
						<div className="flex items-center gap-2">
							<Avatar size="lg" className="rounded-md after:rounded-md">
								{club?.logoURL && (
									<AvatarImage
										src={club.logoURL}
										alt={`${club.name} logo`}
										className="rounded-md"
									/>
								)}
								<AvatarFallback className="rounded-md">
									{club?.shortName?.[0] ?? "?"}
								</AvatarFallback>
							</Avatar>
							<Link
								href={`/clubs/${election.clubId}`}
								className="relative z-10 hover:underline"
							>
								{club?.name}
							</Link>
						</div>
					</CardFooter>
				</Card>
			</div>
			<div className="flex flex-col gap-4">
				<h3 className="text-xl font-semibold tracking-tight">
					Election Period
				</h3>
				<Card>
					<CardContent>
						<div className="line-clamp-1 flex gap-2">
							<IconCalendar className="size-4" />{" "}
							<div className="font-medium">Opens:</div>
							{(() => {
								if (!election.startedAt && !election.endedAt)
									return "Undefined";
								return `${new Date(election.startedAt ?? "").toLocaleString(
									"en-AU",
									{
										dateStyle: "full",
										timeStyle: "short",
									},
								)}`;
							})()}
						</div>
						<div className="line-clamp-1 flex gap-2">
							<IconCalendar className="size-4" />{" "}
							<div className="font-medium">Closes:</div> {(() => {
								if (!election.startedAt && !election.endedAt)
									return "Undefined";
								return `${new Date(election.endedAt ?? "").toLocaleString(
									"en-AU",
									{
										dateStyle: "full",
										timeStyle: "short",
									},
								)}`;
							})()}
						</div>
						<div className="line-clamp-1 flex gap-2 font-medium mt-4">
							<IconClock12 className="size-4" />
							{(() => {
								if (election.status === "ENDED") return "Closed";
								if (!election.startedAt && !election.endedAt)
									return "Undefined";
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
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
