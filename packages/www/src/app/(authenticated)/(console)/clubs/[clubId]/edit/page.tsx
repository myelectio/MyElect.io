import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";
import { getClub, getProfile, updateClub } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { EditClubClientPage } from "./client-page";

export const dynamic = "force-dynamic";

export default async function EditClubPage({
	params,
}: PageProps<"/clubs/[clubId]/edit">) {
	const { clubId } = await params;

	const api = await getServerApi();
	const [club, profile] = await Promise.all([
		getClub(api, clubId),
		getProfile(api),
	]);
	if (!club) notFound();
	if (!profile.isSuperAdmin) notFound();

	async function handleSubmit(formData: { name: string; shortName: string }) {
		"use server";
		await updateClub(await getServerApi(), clubId, formData);
		revalidatePath(`/clubs/${clubId}`);
		redirect(`/clubs/${clubId}`);
	}

	return (
		<EditClubClientPage
			clubId={clubId}
			defaultValues={{ name: club.name, shortName: club.shortName }}
			onSubmit={handleSubmit}
		/>
	);
}
