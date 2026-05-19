import {
	IconArrowBigDownLines,
	IconArrowBigUpLines,
	IconEdit,
	IconPlus,
	IconTrash,
	IconUser,
	IconUserOff,
	IconUserPlus,
} from "@tabler/icons-react";
import { refresh } from "next/cache";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ConfirmationDialog } from "@/components/confirmation-dialog";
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
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import {
	demoteClubAdmin as apiDemoteClubAdmin,
	promoteClubAdmin as apiPromoteClubAdmin,
	deleteClubMembership,
	getClub,
	getClubElections,
	getClubMemberships,
	getProfile,
	isClubAdminOf,
	updateClub,
} from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { ClubElectionsList } from "./_components/club-elections-list";

const toggleClubStatus = async (
	clubId: number,
	status: "ACTIVE" | "INACTIVE",
) => {
	"use server";

	const api = await getServerApi();
	await updateClub(api, `${clubId}`, { status });

	refresh();
};

const promoteClubAdmin = async (clubId: string, userId: number) => {
	"use server";

	const api = await getServerApi();
	await apiPromoteClubAdmin(api, `${clubId}`, `${userId}`);

	refresh();
};

const demoteClubAdmin = async (clubId: string, userId: number) => {
	"use server";

	const api = await getServerApi();
	await apiDemoteClubAdmin(api, `${clubId}`, `${userId}`);

	refresh();
};

const removeClubMembership = async (clubId: string, userId: number) => {
	"use server";

	const api = await getServerApi();
	await deleteClubMembership(api, `${clubId}`, `${userId}`);

	refresh();
};

export default async function ClubDetailPage({
	params,
}: PageProps<"/clubs/[clubId]">) {
	const { clubId } = await params;
	const api = await getServerApi();
	const [club, clubMemberships, clubElections, profile, isClubAdmin] =
		await Promise.all([
			getClub(api, clubId),
			getClubMemberships(api, clubId),
			getClubElections(api, clubId),
			getProfile(api),
			isClubAdminOf(api, clubId),
		]);
	if (!club) notFound();
	const clubAdmins = clubMemberships.filter((m) => m.role === "ADMIN");
	const clubMembers = clubMemberships.filter((m) => m.role === "MEMBER");

	const handleActivate = toggleClubStatus.bind(
		undefined,
		parseInt(clubId, 10),
		"ACTIVE",
	);
	const handleDeactivate = toggleClubStatus.bind(
		undefined,
		parseInt(clubId, 10),
		"INACTIVE",
	);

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
				{profile.isSuperAdmin && (
					<div className="flex gap-2">
						<Button
							variant="outline"
							nativeButton={false}
							render={<Link href={`/clubs/${clubId}/edit`} />}
						>
							<IconEdit className="size-4 mr-1" /> Edit club
						</Button>
						{club.status === "ACTIVE" ? (
							<form action={handleDeactivate}>
								<Button type="submit" variant="destructive">
									<IconUserOff className="size-4 mr-1" />
									Deactivate
								</Button>
							</form>
						) : (
							<form action={handleActivate}>
								<Button type="submit">
									<IconUser className="size-4 mr-1" />
									Activate
								</Button>
							</form>
						)}
					</div>
				)}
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
									club.status === "ACTIVE"
										? "bg-green-100 text-green-700"
										: "bg-red-100 text-red-700"
								}
							>
								{club.status === "ACTIVE" ? "Active" : "Inactive"}
							</Badge>
						</div>
					</CardContent>
				</Card>
			</div>
			{/* Elections */}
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

					{!clubAdmins.length ? (
						<p className="text-sm text-muted-foreground">
							No admins assigned to this club yet.
						</p>
					) : (
						<div className="flex flex-col gap-y-2">
							{clubAdmins.map((admin) => (
								<Card key={admin.user.email}>
									<CardHeader className="flex flex-row items-center justify-between">
										<div>
											<CardTitle className="text-base">
												{admin.user.firstName} {admin.user.lastName}
											</CardTitle>
											<CardDescription>{admin.user.email}</CardDescription>
										</div>
										{profile.isSuperAdmin && (
											<div className="flex items-center gap-2">
												<form>
													<ConfirmationDialog
														title={`Demote ${admin.user.firstName} ${admin.user.lastName} to member of ${club.name}?`}
														onConfirm={demoteClubAdmin.bind(
															undefined,
															clubId,
															admin.user.id,
														)}
													>
														<Button size="sm" variant="outline">
															<IconArrowBigDownLines className="size-4" />{" "}
															Demote to member
														</Button>
													</ConfirmationDialog>
												</form>
											</div>
										)}
									</CardHeader>
								</Card>
							))}
						</div>
					)}
				</div>
			)}
			{/* Members */}
			{(profile.isSuperAdmin || isClubAdmin) && (
				<div className="flex flex-col gap-y-4">
					<div className="flex items-center justify-between">
						<h3 className="text-xl font-semibold tracking-tight">
							Club Members
						</h3>
						{isClubAdmin && (
							<Button
								nativeButton={false}
								render={<Link href={`/clubs/${clubId}/members/new`} />}
							>
								<IconUserPlus className="size-4 mr-1" /> Add member
							</Button>
						)}
					</div>
					{clubMembers.length === 0 ? (
						<p className="text-sm text-muted-foreground">
							No members available.
						</p>
					) : (
						<div className="overflow-hidden rounded-lg border">
							<Table className="[&_th:first-child]:pl-4 [&_th:last-child]:pr-4 [&_td:first-child]:pl-4 [&_td:last-child]:pr-4">
								<TableHeader className="sticky top-0 z-10 bg-muted">
									<TableRow>
										<TableHead>No</TableHead>
										<TableHead>Name</TableHead>
										<TableHead>Email Address</TableHead>
										<TableHead className="w-px whitespace-nowrap">
											Action
										</TableHead>
									</TableRow>
								</TableHeader>
								<TableBody className="**:data-[slot=table-cell]:first:w-8">
									{clubMembers.map((member, index) => {
										return (
											<TableRow key={member.user.email}>
												<TableCell className="font-medium">
													{index + 1}
												</TableCell>
												<TableCell className="font-medium">
													{member.user.firstName} {member.user.lastName}
												</TableCell>
												<TableCell>{member.user.email}</TableCell>
												<TableCell className="w-px whitespace-nowrap">
													<div className="flex gap-x-2">
														<form>
															<ConfirmationDialog
																title={`Promote ${member.user.firstName} ${member.user.lastName} to admin of ${club.name}?`}
																onConfirm={promoteClubAdmin.bind(
																	undefined,
																	clubId,
																	member.user.id,
																)}
															>
																<Button size="sm" variant="outline">
																	<IconArrowBigUpLines className="size-4" />{" "}
																	Promote to admin
																</Button>
															</ConfirmationDialog>
														</form>
														<form>
															<ConfirmationDialog
																title={`Remove ${member.user.firstName} ${member.user.lastName} from ${club.name}?`}
																onConfirm={removeClubMembership.bind(
																	undefined,
																	clubId,
																	member.user.id,
																)}
															>
																<Button variant="destructive" size="sm">
																	Remove
																	<IconTrash />
																</Button>
															</ConfirmationDialog>
														</form>
													</div>
												</TableCell>
											</TableRow>
										);
									})}
								</TableBody>
							</Table>
						</div>
					)}
				</div>
			)}
		</div>
	);
}
