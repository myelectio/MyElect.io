import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";
import {
	addClubMembership,
	getClub,
	getClubAdmins,
	getClubMembers,
	getProfile,
	getUsers,
} from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { NewClubMembershipClientPage } from "../../_components/new-membership-client-page";

export const dynamic = "force-dynamic";

export default async function NewClubAdminPage({
	params,
}: {
	params: Promise<{ clubId: string }>;
}) {
	const { clubId } = await params;

	const api = await getServerApi();
	const [club, admins, members, users, profile] = await Promise.all([
		getClub(api, clubId),
		getClubAdmins(api, clubId),
		getClubMembers(api, clubId),
		getUsers(api),
		getProfile(api),
	]);
	if (!club) notFound();
	if (!profile.isSuperAdmin) notFound();
	if (admins.length > 0) redirect(`/clubs/${clubId}`);

	const taken = new Set([
		...admins.map((m) => m.user.id),
		...members.map((m) => m.user.id),
		profile.id,
	]);

	async function handleSubmit(formData: { userId: number }) {
		"use server";
		await addClubMembership(await getServerApi(), clubId, {
			userId: formData.userId,
			role: "ADMIN",
		});
		revalidatePath(`/clubs/${clubId}`);
		redirect(`/clubs/${clubId}`);
	}

	return (
		<NewClubMembershipClientPage
			clubId={clubId}
			clubName={club.name}
			membershipRole="ADMIN"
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
