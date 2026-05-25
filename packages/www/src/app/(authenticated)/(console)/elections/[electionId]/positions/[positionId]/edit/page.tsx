import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";
import { getPosition, updatePosition } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { EditPositionClientPage } from "./client-page";

export const dynamic = "force-dynamic";

export default async function EditPositionPage({
	params,
}: PageProps<"/elections/[electionId]/positions/[positionId]/edit">) {
	const { electionId, positionId } = await params;

	const api = await getServerApi();
	const position = await getPosition(api, electionId, positionId);
	if (!position) return notFound();

	async function handleUpdate(formData: {
		title: string;
		method: "PREFERENTIAL" | "PLURALITY";
		winnersCount: number;
	}) {
		"use server";
		await updatePosition(
			await getServerApi(),
			electionId,
			positionId,
			formData,
		);
		revalidatePath(`/elections/${electionId}/positions/${positionId}/edit`);
		redirect(`/elections/${electionId}/positions`);
	}

	return (
		<EditPositionClientPage
			electionId={electionId}
			position={position}
			onUpdate={handleUpdate}
		/>
	);
}
