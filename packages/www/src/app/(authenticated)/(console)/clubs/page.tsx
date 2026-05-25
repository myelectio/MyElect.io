import type { Club, Election, ElectionStatus } from "@myelect.io/client";
import { IconEye } from "@tabler/icons-react";
import { AnimatePresence } from "motion/react";
import Link from "next/link";
import { useMemo } from "react";
import { MotionNextLink } from "@/components/motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardAction,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getClubs, getElections, getProfile } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { getSearchParam } from "@/lib/utils";

type ClubCardProps = {
	club: Club;
	elections: Pick<Election, "status">[];
	isSuperAdmin: boolean;
};

const ClubCard = ({ club, elections, isSuperAdmin }: ClubCardProps) => {
	const electionCountByStatus = useMemo(() => {
		const count: { [K in ElectionStatus]: number } = {
			ACTIVE: 0,
			PENDING: 0,
			DRAFT: 0,
			ENDED: 0,
		};
		for (const election of elections) ++count[election.status];
		return count;
	}, [elections]);

	return (
		<Card
			key={club.id}
			className="hover:bg-muted/50 transition-colors h-full"
			render={
				<MotionNextLink
					layout
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					href={`/clubs/${club.id}`}
				/>
			}
		>
			<CardHeader>
				<Avatar size="lg" className="rounded-md after:rounded-md">
					{club.logoURL && (
						<AvatarImage
							src={club.logoURL}
							alt={`${club.name} logo`}
							className="rounded-md"
						/>
					)}
					<AvatarFallback className="rounded-md">
						{club.shortName[0]}
					</AvatarFallback>
				</Avatar>
				<CardTitle className="text-xl font-semibold tracking-tight">
					{club.shortName}
				</CardTitle>
				<CardDescription>{club.name}</CardDescription>
				{isSuperAdmin && (
					<CardAction>
						{club.status === "INACTIVE" && (
							<Badge className="bg-red-100 text-red-700">Inactive</Badge>
						)}
					</CardAction>
				)}
			</CardHeader>
			<CardContent className="flex flex-col gap-2 text-xs mt-auto">
				<div className="flex gap-2 text-xs">
					<Badge className="bg-green-100 text-green-700">
						Active: {electionCountByStatus.ACTIVE}
					</Badge>
					{isSuperAdmin && (
						<>
							<Badge className="bg-blue-100 text-blue-700">
								Scheduled: {electionCountByStatus.PENDING}
							</Badge>
							<Badge className="bg-yellow-100 text-yellow-700">
								Draft: {electionCountByStatus.DRAFT}
							</Badge>
						</>
					)}
					<Badge className="bg-gray-100 text-gray-700">
						Ended: {electionCountByStatus.ENDED}
					</Badge>
				</div>
			</CardContent>
		</Card>
	);
};

type ClubListProps = {
	clubs: Club[];
	elections: Pick<Election, "clubId" | "status">[];
	isSuperAdmin: boolean;
};

const ClubList = ({ clubs, elections, isSuperAdmin }: ClubListProps) => {
	const electionsByClubId = useMemo(() => {
		const map = new Map<Club["id"], Pick<Election, "status">[]>();
		for (const election of elections) {
			const clubElections = map.get(election.clubId) ?? [];
			clubElections.push(election);
			map.set(election.clubId, clubElections);
		}
		return map;
	}, [elections]);

	return (
		<div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
			<AnimatePresence>
				{clubs.map((club) => (
					<ClubCard
						key={club.id}
						club={club}
						elections={electionsByClubId.get(club.id) ?? []}
						isSuperAdmin={isSuperAdmin}
					/>
				))}
			</AnimatePresence>
		</div>
	);
};

type ClubsFilter = "all" | "admin" | "member";

export default async ({ searchParams }: PageProps<"/clubs">) => {
	const api = await getServerApi();
	const [profile, clubs, elections] = await Promise.all([
		getProfile(api),
		getClubs(api),
		getElections(api),
	]);
	const isClubAdmin = !!clubs
		.flatMap((club) => club.memberships)
		.filter((membership) => membership.userId === profile.id)
		.map((membership) => membership.role)
		.filter((role) => role === "ADMIN").length;
	const isSuperAdmin = profile.isSuperAdmin;

	const as = getSearchParam(await searchParams, "as");
	const defaultFilter: ClubsFilter = isSuperAdmin
		? "all"
		: isClubAdmin
			? "admin"
			: "member";
	const filter: ClubsFilter =
		(as === "all" && isSuperAdmin) ||
		(as === "admin" && isClubAdmin) ||
		as === "member"
			? (as as ClubsFilter)
			: defaultFilter;

	const filteredClubs =
		filter === "all"
			? clubs
			: filter === "admin"
				? clubs.filter(
						(club) =>
							club.memberships.filter(
								(membership) =>
									membership.userId === profile.id &&
									membership.role === "ADMIN",
							).length,
					)
				: clubs.filter(
						(club) =>
							club.memberships.filter(
								(membership) =>
									membership.userId === profile.id &&
									membership.role === "MEMBER",
							).length,
					);

	const tabs = [
		isSuperAdmin && { value: "all" as const, label: "All", href: "/clubs" },
		isClubAdmin && {
			value: "admin" as const,
			label: "As admin",
			href: "/clubs?as=admin",
		},
		{
			value: "member" as const,
			label: "As member",
			href: "/clubs?as=member",
		},
	].filter((t): t is { value: ClubsFilter; label: string; href: string } =>
		Boolean(t),
	);

	return (
		<div className="flex flex-col gap-y-8">
			{/* Heading */}
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-3xl font-semibold tracking-tight mb-2">Clubs</h1>
					<p className="text-sm text-muted-foreground">View all clubs.</p>
				</div>
			</div>
			{/* Club Management */}
			{profile.isSuperAdmin && (
				<div className="space-y-4">
					<h3 className="text-xl font-semibold tracking-tight">
						Club management
					</h3>
					<div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
						<Card>
							<CardHeader>
								<CardTitle className="text-base">
									Role escalation requests
								</CardTitle>
								<CardDescription>
									Review pending role escalation requests.
								</CardDescription>
							</CardHeader>
							<CardContent className="items-end">
								<Button
									nativeButton={false}
									render={<Link href="/role-escalation" />}
								>
									<IconEye />
									View requests
								</Button>
							</CardContent>
						</Card>
					</div>
				</div>
			)}

			{/* Clubs Overview */}
			<div className="space-y-4">
				<div className="flex items-center justify-between gap-4">
					<h3 className="text-xl font-semibold tracking-tight">
						Clubs you are participating
					</h3>
					{tabs.length > 1 && (
						<Tabs value={filter}>
							<TabsList>
								{tabs.map((tab) => (
									<TabsTrigger
										key={tab.value}
										value={tab.value}
										nativeButton={false}
										render={<Link href={tab.href} replace />}
									>
										{tab.label}
									</TabsTrigger>
								))}
							</TabsList>
						</Tabs>
					)}
					{tabs.length < 1 && (
						<p className="text-sm text-muted-foreground">
							You are not participating in any clubs.
						</p>
					)}
				</div>
				<ClubList
					clubs={filteredClubs}
					elections={elections}
					isSuperAdmin={isSuperAdmin}
				/>
			</div>
		</div>
	);
};
