import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";
import {
	addClubMembership,
	getClub,
	getClubAdmins,
	getClubMembers,
	getUsers,
} from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { NewClubMembersClientPage } from "../../_components/new-members-client-page";

export const dynamic = "force-dynamic";

export default async function NewClubMemberPage({
	params,
}: {
	params: Promise<{ clubId: string }>;
}) {
	const { clubId } = await params;

	const api = await getServerApi();
	const [club, admins, members, users] = await Promise.all([
		getClub(api, clubId),
		getClubAdmins(api, clubId),
		getClubMembers(api, clubId),
		getUsers(api),
	]);
	if (!club) notFound();

	const taken = new Set([
		...admins.map((m) => m.user.id),
		...members.map((m) => m.user.id),
	]);

	async function handleSubmit(formData: { userIds: number[] }) {
		"use server";
		const api = await getServerApi();
		for (const userId of formData.userIds) {
			await addClubMembership(api, clubId, { userId, role: "MEMBER" });
		}
		revalidatePath(`/clubs/${clubId}`);
		redirect(`/clubs/${clubId}`);
	}

	return (
		<NewClubMembersClientPage
			clubId={clubId}
			clubName={club.name}
			users={users
				.filter((u) => !taken.has(u.id))
				.map((u) => ({
					id: u.id,
					name: `${u.firstName} ${u.lastName}`.trim() || u.email,
					email: u.email,
				}))}
			onSubmit={handleSubmit}
		/>
	);
}
