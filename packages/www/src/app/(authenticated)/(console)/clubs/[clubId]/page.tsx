import { notFound } from "next/navigation";
import {
	getClub,
	getClubElections,
	getClubMemberships,
	getProfile,
	isClubAdminOf,
} from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import {
	deleteClubMemberAction,
	demoteClubAdminAction,
	getClubAction,
	getClubElectionsAction,
	getClubMembershipsAction,
	promoteClubAdminAction,
	updateClubStatusAction,
} from "./actions";
import ClubDetail from "./client-page";

export const dynamic = "force-dynamic";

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

	const fetchClub = getClubAction.bind(undefined, club.id);
	const fetchClubElections = getClubElectionsAction.bind(undefined, club.id);
	const fetchClubMemberships = getClubMembershipsAction.bind(
		undefined,
		club.id,
	);
	const onClubStatusChange = updateClubStatusAction.bind(undefined, club.id);
	const onClubAdminPromote = promoteClubAdminAction.bind(undefined, club.id);
	const onClubAdminDemote = demoteClubAdminAction.bind(undefined, club.id);
	const onClubMemberRemove = deleteClubMemberAction.bind(undefined, club.id);

	return (
		<ClubDetail
			isSuperAdmin={isSuperAdmin}
			isClubAdmin={isClubAdmin}
			currentUserId={currentUserId}
			clubId={clubId}
			fetchClub={fetchClub}
			fetchClubElections={fetchClubElections}
			fetchClubMemberships={fetchClubMemberships}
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
