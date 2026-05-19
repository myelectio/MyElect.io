import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";
import {
	deleteCandidate,
	getCandidates,
	getPositions,
	getUsers,
	updatePosition,
} from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { EditPositionClientPage } from "./client-page";

export default async function EditPositionPage({
	params,
}: PageProps<"/elections/[electionId]/positions/[positionId]/edit">) {
	const { electionId, positionId } = await params;

	const api = await getServerApi();
	const [positionsResp, candidatesResp, users] = await Promise.all([
		getPositions(api, electionId),
		getCandidates(api, electionId, positionId),
		getUsers(api),
	]);

	const positions = Array.isArray(positionsResp)
		? positionsResp
		: ((positionsResp as { data?: unknown[] }).data ?? []);
	const candidates = Array.isArray(candidatesResp)
		? candidatesResp
		: ((candidatesResp as { data?: unknown[] }).data ?? []);

	const position = (
		positions as {
			id: number;
			title: string;
			method: "PREFERENTIAL" | "PLURALITY";
			winnersCount: number;
		}[]
	).find((p) => `${p.id}` === positionId);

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

	async function handleDeleteCandidate(userId: string) {
		"use server";
		await deleteCandidate(await getServerApi(), electionId, positionId, userId);
		revalidatePath(`/elections/${electionId}/positions/${positionId}/edit`);
	}

	return (
		<EditPositionClientPage
			electionId={electionId}
			positionId={positionId}
			position={position}
			candidates={(
				candidates as { user: { id: number }; manifesto: string }[]
			).map((c) => ({ userId: c.user.id, manifesto: c.manifesto }))}
			users={users.map((u) => ({
				id: u.id,
				name: `${u.firstName} ${u.lastName}`.trim() || u.email,
				email: u.email,
			}))}
			onUpdate={handleUpdate}
			onDeleteCandidate={handleDeleteCandidate}
		/>
	);
}
