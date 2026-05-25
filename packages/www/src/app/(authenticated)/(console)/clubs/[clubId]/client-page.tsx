"use client";

import type {
	Club,
	ClubMembership,
	ElectionWithId,
	User,
} from "@myelect.io/client";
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
import { useQuery, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { startTransition, useMemo } from "react";
import { toast } from "sonner";
import { ConfirmationDialog } from "@/components/confirmation-dialog";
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
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { ClubElectionsList } from "./_components/club-elections-list";

const groupClubMembershipsByRole = (memberships: ClubMembership[]) => {
	const admins: ClubMembership[] = [];
	const members: ClubMembership[] = [];
	for (const membership of memberships) {
		switch (membership.role) {
			case "ADMIN":
				admins.push(membership);
				break;
			case "MEMBER":
				members.push(membership);
				break;
			default:
				throw new Error(`Unknown club membership role: ${membership.role}`, {
					cause: membership,
				});
		}
	}
	return [admins, members] as const;
};

type ClubDetailProps = {
	isSuperAdmin: boolean;
	isClubAdmin: boolean;
	currentUserId: User["id"];

	club: Club;
	clubElections: Omit<ElectionWithId, "canCastVote">[];
	clubMemberships: ClubMembership[];
	onClubStatusChange: (status: Club["status"]) => void;
	onClubAdminPromote: (userId: User["id"]) => void;
	onClubAdminDemote: (userId: User["id"]) => void;
	onClubMemberRemove: (userId: User["id"]) => void;
};

const ClubDetail = ({
	isSuperAdmin,
	isClubAdmin,
	currentUserId,
	club,
	clubElections,
	clubMemberships,
	onClubStatusChange,
	onClubAdminPromote,
	onClubAdminDemote,
	onClubMemberRemove,
}: ClubDetailProps) => {
	const [clubAdmins, clubMembers] = useMemo(
		() => groupClubMembershipsByRole(clubMemberships),
		[clubMemberships],
	);

	return (
		<div className="flex flex-col gap-y-8">
			{/* Heading */}
			<div className="flex items-center justify-between">
				<div className="flex gap-x-4">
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
					<div>
						<h1 className="text-3xl font-semibold tracking-tight mb-2">
							{club.shortName}
						</h1>
						<p className="text-sm text-muted-foreground">{club.name}</p>
					</div>
				</div>
				{isSuperAdmin && (
					<div className="flex gap-2">
						<Button
							variant="outline"
							nativeButton={false}
							render={<Link href={`/clubs/${club.id}/edit`} />}
						>
							<IconEdit className="size-4 mr-1" /> Edit club
						</Button>
						{club.status === "ACTIVE" ? (
							<form action={() => onClubStatusChange("INACTIVE")}>
								<Button type="submit" variant="destructive">
									<IconUserOff className="size-4 mr-1" />
									Deactivate
								</Button>
							</form>
						) : club.status === "INACTIVE" ? (
							<form action={() => onClubStatusChange("ACTIVE")}>
								<Button type="submit">
									<IconUser className="size-4 mr-1" />
									Activate
								</Button>
							</form>
						) : (
							void (club.status satisfies never)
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
							{club.status === "ACTIVE" ? (
								<Badge className="bg-green-100 text-green-700">Active</Badge>
							) : (
								<Badge className="bg-red-100 text-red-700">Inactive</Badge>
							)}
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
					{isClubAdmin && (
						<Button
							nativeButton={false}
							render={<Link href={`/elections/new?club=${club.id}`} />}
						>
							<IconPlus className="size-4 mr-1" /> Create election
						</Button>
					)}
				</div>
				<ClubElectionsList elections={clubElections} />
			</div>
			{/* Admins */}
			{(isSuperAdmin || isClubAdmin) && (
				<div className="flex flex-col gap-y-4">
					<div className="flex items-center justify-between">
						<h3 className="text-xl font-semibold tracking-tight">
							Club Admins
						</h3>
						{isSuperAdmin &&
							clubAdmins.length === 0 &&
							clubMembers.length === 0 && (
								<Button
									nativeButton={false}
									render={<Link href={`/clubs/${club.id}/admins/new`} />}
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
									<CardHeader className="flex items-center justify-between">
										<div>
											<CardTitle className="text-base">
												{admin.user.firstName} {admin.user.lastName}
											</CardTitle>
											<CardDescription>{admin.user.email}</CardDescription>
										</div>
										{isSuperAdmin && (
											<div className="flex items-center gap-2">
												<form>
													<ConfirmationDialog
														title={`Demote ${admin.user.firstName} ${admin.user.lastName} to member of ${club.name}?`}
														onConfirm={() => onClubAdminDemote(admin.user.id)}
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
			{(isSuperAdmin || isClubAdmin) && (
				<div className="flex flex-col gap-y-4">
					<div className="flex items-center justify-between">
						<h3 className="text-xl font-semibold tracking-tight">
							Club Members
						</h3>
						{isClubAdmin && (
							<Button
								nativeButton={false}
								render={<Link href={`/clubs/${club.id}/members/new`} />}
							>
								<IconUserPlus className="size-4 mr-1" /> Add member
							</Button>
						)}
					</div>
					{!clubMembers.length ? (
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
																title={`Remove ${member.user.firstName} ${member.user.lastName} from ${club.name}?`}
																onConfirm={() =>
																	onClubMemberRemove(member.user.id)
																}
															>
																<Button variant="destructive" size="sm">
																	Remove
																	<IconTrash />
																</Button>
															</ConfirmationDialog>
														</form>
														{member.user.id !== currentUserId && (
															<form>
																<ConfirmationDialog
																	title={`Promote ${member.user.firstName} ${member.user.lastName} to admin of ${club.name}?`}
																	onConfirm={() =>
																		onClubAdminPromote(member.user.id)
																	}
																>
																	<Button size="sm" variant="outline">
																		<IconArrowBigUpLines className="size-4" />{" "}
																		Promote to admin
																	</Button>
																</ConfirmationDialog>
															</form>
														)}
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
};

type Props = {
	isSuperAdmin: boolean;
	isClubAdmin: boolean;
	currentUserId: User["id"];

	clubId: string;
	fetchClub: () => Promise<Club>;
	fetchClubElections: () => Promise<Omit<ElectionWithId, "canCastVote">[]>;
	fetchClubMemberships: () => Promise<ClubMembership[]>;

	initialClub: Club;
	initialClubElections: Omit<ElectionWithId, "canCastVote">[];
	initialClubMemberships: ClubMembership[];

	onClubStatusChange: (status: Club["status"]) => Promise<void>;
	onClubAdminPromote: (userId: User["id"]) => Promise<void>;
	onClubAdminDemote: (userId: User["id"]) => Promise<void>;
	onClubMemberRemove: (userId: User["id"]) => Promise<void>;
};

export default ({
	isSuperAdmin,
	isClubAdmin,
	currentUserId,
	clubId,
	fetchClub,
	fetchClubElections,
	fetchClubMemberships,
	initialClub,
	initialClubElections,
	initialClubMemberships,
	onClubStatusChange,
	onClubAdminPromote,
	onClubAdminDemote,
	onClubMemberRemove,
}: Props) => {
	const queryClient = useQueryClient();

	const clubQueryKey = ["clubs", clubId];
	const { data: club } = useQuery({
		queryKey: clubQueryKey,
		queryFn: fetchClub,
		initialData: initialClub,
	});

	const clubElectionsQueryKey = clubQueryKey.concat(["elections"]);
	const { data: clubElections } = useQuery({
		queryKey: clubElectionsQueryKey,
		queryFn: fetchClubElections,
		initialData: initialClubElections,
	});

	const clubMembershipsQueryKey = clubQueryKey.concat(["memberships"]);
	const { data: clubMemberships } = useQuery({
		queryKey: clubMembershipsQueryKey,
		queryFn: fetchClubMemberships,
		initialData: initialClubMemberships,
	});

	const handleClubStatusChange = (status: Club["status"]) => {
		startTransition(async () => {
			const prevClub = club;
			const nextClub = { ...prevClub, status } satisfies Club;
			queryClient.setQueryData(clubQueryKey, nextClub);
			try {
				await onClubStatusChange(nextClub.status);
				toast.success(
					`Club ${status === "ACTIVE" ? "activated" : "deactivated"}`,
				);
			} catch {
				queryClient.setQueryData(clubQueryKey, prevClub);
				toast.error(
					`Cannot ${status === "ACTIVE" ? "activate" : "deactivate"} club`,
				);
			}
		});
	};

	const handleClubAdminPromote = (userId: User["id"]) => {
		startTransition(async () => {
			const prevClubMemberships = clubMemberships;
			const nextClubMemberships = prevClubMemberships.map((membership) =>
				membership.user.id === userId
					? ({ ...membership, role: "ADMIN" } satisfies ClubMembership)
					: membership,
			);
			queryClient.setQueryData(clubMembershipsQueryKey, nextClubMemberships);
			try {
				await onClubAdminPromote(userId);
				toast.success("Member promoted");
			} catch {
				queryClient.setQueryData(clubMembershipsQueryKey, prevClubMemberships);
				toast.error("Cannot promote member");
			}
		});
	};

	const handleClubAdminDemote = (userId: User["id"]) => {
		startTransition(async () => {
			const prevClubMemberships = clubMemberships;
			const nextClubMemberships = prevClubMemberships.map((membership) =>
				membership.user.id === userId
					? ({ ...membership, role: "MEMBER" } satisfies ClubMembership)
					: membership,
			);
			queryClient.setQueryData(clubMembershipsQueryKey, nextClubMemberships);
			try {
				await onClubAdminDemote(userId);
				toast.success("Admin demoted");
			} catch {
				queryClient.setQueryData(clubMembershipsQueryKey, prevClubMemberships);
				toast.error("Cannot demote admin");
			}
		});
	};

	const handleClubMemberRemove = (userId: User["id"]) => {
		startTransition(async () => {
			const prevClubMemberships = clubMemberships;
			const nextClubMemberships = prevClubMemberships.filter(
				(membership) => membership.user.id !== userId,
			);
			queryClient.setQueryData(clubMembershipsQueryKey, nextClubMemberships);
			try {
				await onClubMemberRemove(userId);
				toast.success("Member removed");
			} catch {
				queryClient.setQueryData(clubMembershipsQueryKey, prevClubMemberships);
				toast.error("Cannot remove member");
			}
		});
	};

	return (
		<ClubDetail
			isSuperAdmin={isSuperAdmin}
			isClubAdmin={isClubAdmin}
			currentUserId={currentUserId}
			club={club}
			clubElections={clubElections}
			clubMemberships={clubMemberships}
			onClubStatusChange={handleClubStatusChange}
			onClubAdminPromote={handleClubAdminPromote}
			onClubAdminDemote={handleClubAdminDemote}
			onClubMemberRemove={handleClubMemberRemove}
		/>
	);
};
