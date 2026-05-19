import { IconEye } from "@tabler/icons-react";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import {
	getClubs,
	getClubsAsAdmin,
	getClubsAsMember,
	getElections,
	getProfile,
} from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { cn } from "@/lib/utils";

type ClubsFilter = "all" | "admin" | "member";

export default async function ClubManagementPage({
	searchParams: searchParamsPromise,
}: PageProps<"/clubs">) {
	const api = await getServerApi();
	const [profile, adminClubs, elections] = await Promise.all([
		getProfile(api),
		getClubsAsAdmin(api),
		getElections(api),
	]);
	const isClubAdmin = adminClubs.length > 0;
	const isSuperAdmin = profile.isSuperAdmin;

	const searchParams = await searchParamsPromise;
	// biome-ignore lint/complexity/useLiteralKeys: ts(4111)
	const requested = searchParams["as"] as string | undefined;
	const defaultFilter: ClubsFilter = isSuperAdmin
		? "all"
		: isClubAdmin
			? "admin"
			: "member";
	const filter: ClubsFilter =
		(requested === "all" && isSuperAdmin) ||
		(requested === "admin" && isClubAdmin) ||
		requested === "member"
			? (requested as ClubsFilter)
			: defaultFilter;

	const clubs =
		filter === "all"
			? await getClubs(api)
			: filter === "admin"
				? adminClubs
				: await getClubsAsMember(api);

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
					<h2 className="text-3xl font-semibold tracking-tight mb-2">Clubs</h2>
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
									Review and approve pending role escalation requests.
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
						<div className="inline-flex rounded-lg border bg-background p-0.5">
							{tabs.map((tab) => {
								const active = tab.value === filter;
								return (
									<Button
										key={tab.value}
										variant={active ? "secondary" : "ghost"}
										size="sm"
										nativeButton={false}
										aria-pressed={active}
										className={cn(
											"rounded-md",
											!active && "text-muted-foreground",
										)}
										render={<Link href={tab.href} />}
									>
										{tab.label}
									</Button>
								);
							})}
						</div>
					)}
				</div>
				{clubs.length === 0 && (
					<p className="text-sm text-muted-foreground">
						You are not part of any clubs in this category.
					</p>
				)}
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
					{clubs.map((club) => {
						const clubElections = elections.filter((e) => e.clubId === club.id);
						const ongoing = clubElections.filter(
							(e) => e.status === "ACTIVE",
						).length;
						const upcoming = clubElections.filter(
							(e) => e.status === "PENDING",
						).length;
						const past = clubElections.filter(
							(e) => e.status === "ENDED",
						).length;

						return (
							<Link key={club.id} href={`/clubs/${club.id}`}>
								<Card className="hover:bg-muted/50 transition-colors h-full">
									<CardHeader>
										<Avatar
											size="lg"
											className="size-20 shrink-0 rounded-md after:rounded-md mb-1"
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
										<CardTitle className="text-xl font-semibold tracking-tight">
											{club.shortName}
										</CardTitle>
										<CardDescription>{club.name}</CardDescription>
									</CardHeader>
									<CardContent className="flex flex-col gap-2 text-xs mt-auto">
										{profile.isSuperAdmin && (
											<div>
												<Badge
													className={
														club.status === "ACTIVE"
															? "bg-green-100 text-green-700"
															: "bg-red-100 text-red-700"
													}
												>
													{club.status === "ACTIVE" ? "Active" : "Inactive"}
												</Badge>
											</div>
										)}
										<div className="flex gap-2 text-xs">
											<Badge className="bg-blue-100 text-blue-700">
												Ongoing: {ongoing}
											</Badge>
											<Badge className="bg-yellow-100 text-yellow-700">
												Upcoming: {upcoming}
											</Badge>
											<Badge className="bg-gray-100 text-gray-600">
												Past: {past}
											</Badge>
										</div>
									</CardContent>
								</Card>
							</Link>
						);
					})}
				</div>
			</div>
		</div>
	);
}
