import { IconEdit, IconUsers, IconUserOff, IconUserPlus } from "@tabler/icons-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { admins } from "@/data/admin";
import { clubs } from "@/data/clubs";

export default async function SuperAdminClubPage({
	params,
}: PageProps<"/clubs/[clubId]">) {
	const { clubId } = await params;
	const club = clubs.find((c) => c.id === clubId);
	if (!club) throw new Error(); // TODO
	const clubAdmins = admins.filter((a) => a.clubId === clubId);

	return (
		<div className="flex flex-col gap-y-8">
			{/* Heading */}
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-3xl font-semibold tracking-tight mb-2">
						{club.shortName}
					</h1>
					<p className="text-sm text-muted-foreground">{club.name}</p>
				</div>
				<div className="flex gap-2">
					<Button
						variant="outline"
						nativeButton={false}
						render={<Link href={`/clubs/${clubId}/edit`} />}
					>
						<IconEdit className="size-4 mr-1" /> Edit Club
					</Button>
					<Button variant="destructive">
						<IconUserOff className="size-4 mr-1" />
						{club.active ? "Deactivate" : "Activate"}
					</Button>
				</div>
			</div>

			{/* Quick Links */}
			<div className="flex gap-2">
				<Button
					variant="outline"
					nativeButton={false}
					render={<Link href={`/clubs/${clubId}/members`} />}
				>
					<IconUsers className="size-4 mr-1" /> Members
				</Button>
				<Button
					variant="outline"
					nativeButton={false}
					render={<Link href={`/clubs/${clubId}/admins`} />}
				>
					<IconUserPlus className="size-4 mr-1" /> Admins
				</Button>
			</div>

			{/* Club Info */}
			<div className="flex flex-col gap-y-4">
				<h3 className="text-xl font-semibold tracking-tight">Club Details</h3>
				<Card>
					<CardContent className="space-y-2">
						<div className="flex gap-2">
							<span className="font-medium w-32">Full Name</span>
							<span>{club.name}</span>
						</div>
						<div className="flex gap-2">
							<span className="font-medium w-32">Short Name</span>
							<span>{club.shortName}</span>
						</div>
						<div className="flex gap-2">
							<span className="font-medium w-32">Status</span>
							<Badge
								className={
									club.active
										? "bg-green-100 text-green-700"
										: "bg-red-100 text-red-700"
								}
							>
								{club.active ? "Active" : "Inactive"}
							</Badge>
						</div>
					</CardContent>
				</Card>
			</div>

			{/* Admins */}
			<div className="flex flex-col gap-y-4">
				<div className="flex items-center justify-between">
					<h3 className="text-xl font-semibold tracking-tight">
						Club Elections
					</h3>
					{isClubAdmin && club.status === "ACTIVE" && (
						<Button
							nativeButton={false}
							render={<Link href={`/elections/new?club=${clubId}`} />}
						>
							<IconPlus className="size-4 mr-1" /> Create new election
						</Button>
					)}
				</div>
				<ClubElectionsList elections={clubElections} />
			</div>
			{/* Admins */}
			{(profile.isSuperAdmin || isClubAdmin) && (
				<div className="flex flex-col gap-y-4">
					<div className="flex items-center justify-between">
						<h3 className="text-xl font-semibold tracking-tight">
							Club Admins
						</h3>
						{profile.isSuperAdmin && (
							<Button
								nativeButton={false}
								render={<Link href={`/clubs/${clubId}/admins/new`} />}
							>
								<IconUserPlus className="size-4 mr-1" /> Add admin
							</Button>
						)}
					</div>

				{clubAdmins.length === 0 ? (
					<p className="text-sm text-muted-foreground">
						No admins assigned to this club yet.
					</p>
				) : (
					<div className="flex flex-col gap-y-2">
						{clubAdmins.map((admin) => (
							<Card key={admin.id}>
								<CardHeader className="flex flex-row items-center justify-between">
									<div>
										<CardTitle className="text-base">{admin.name}</CardTitle>
										<CardDescription>{admin.email}</CardDescription>
									</div>
									<div className="flex items-center gap-2">
										<Badge variant="outline">{admin.role}</Badge>
										<Button variant="destructive">
											<IconUserOff className="size-4" />
										</Button>
									</div>
								</CardHeader>
							</Card>
						))}
					</div>
				)}
			</div>
		</div>
	);
}
