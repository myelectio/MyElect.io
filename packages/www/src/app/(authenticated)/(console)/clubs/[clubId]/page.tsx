import type { Club } from "@myelect.io/client";
import { notFound } from "next/navigation";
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
import ClubDetail from "./client-page";

const updateClubStatus = async (clubId: Club["id"], status: Club["status"]) => {
	"use server";

	const api = await getServerApi();
	await updateClub(api, `${clubId}`, { status });
};

const promoteClubAdmin = async (clubId: Club["id"], userId: number) => {
	"use server";

	const api = await getServerApi();
	await apiPromoteClubAdmin(api, `${clubId}`, `${userId}`);
};

const demoteClubAdmin = async (clubId: Club["id"], userId: number) => {
	"use server";

	const api = await getServerApi();
	await apiDemoteClubAdmin(api, `${clubId}`, `${userId}`);
};

const removeClubMember = async (clubId: Club["id"], userId: number) => {
	"use server";

	const api = await getServerApi();
	await deleteClubMembership(api, `${clubId}`, `${userId}`);
};

export default async ({ params }: PageProps<"/clubs/[clubId]">) => {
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
	const isSuperAdmin = profile.isSuperAdmin;
	const currentUserId = profile.id;

	const onClubStatusChange = updateClubStatus.bind(undefined, club.id);
	const onClubAdminPromote = promoteClubAdmin.bind(undefined, club.id);
	const onClubAdminDemote = demoteClubAdmin.bind(undefined, club.id);
	const onClubMemberRemove = removeClubMember.bind(undefined, club.id);

	return (
		<ClubDetail
			isSuperAdmin={isSuperAdmin}
			isClubAdmin={isClubAdmin}
			currentUserId={currentUserId}
			initialClub={club}
			initialClubElections={clubElections}
			initialClubMemberships={clubMemberships}
			onClubStatusChange={onClubStatusChange}
			onClubAdminPromote={onClubAdminPromote}
			onClubAdminDemote={onClubAdminDemote}
			onClubMemberRemove={onClubMemberRemove}
		/>
	);
};
