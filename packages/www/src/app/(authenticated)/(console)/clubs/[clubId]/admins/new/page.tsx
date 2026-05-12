import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";
import {
	getClub,
	getClubAdmins,
	getUsers,
	updateClubMembership,
} from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { NewClubMembershipClientPage } from "../../_components/new-membership-client-page";

export default async function NewClubAdminPage({
	params,
}: {
	params: Promise<{ clubId: string }>;
}) {
	const { clubId } = await params;

	const api = await getServerApi();
	const [club, admins, users] = await Promise.all([
		getClub(api, clubId),
		getClubAdmins(api, clubId),
		getUsers(api),
	]);
	if (!club) notFound();

	const taken = new Set([...admins.map((m) => m.user.id)]);

	async function handleSubmit(formData: { userId: number }) {
		"use server";
		await updateClubMembership(
			await getServerApi(),
			clubId,
			`${formData.userId}`,
			"ADMIN",
		);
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
