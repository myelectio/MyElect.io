import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";
import {
	deleteCandidate,
	getCandidates,
	getPositions,
	updatePosition,
} from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { EditPositionClientPage } from "./client-page";

export default async function PositionCandidatesPage({
	params,
}: PageProps<"/elections/[electionId]/positions/[positionId]/candidates">) {
	const { electionId, positionId } = await params;

	const api = await getServerApi();
	const [positionsResp, candidatesResp] = await Promise.all([
		getPositions(api, electionId),
		getCandidates(api, electionId, positionId),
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

	const typedCandidates = candidates as {
		user: {
			id: number;
			firstName: string;
			lastName: string;
			email: string;
		};
		manifesto: string;
	}[];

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
			candidates={typedCandidates.map((c) => ({
				userId: c.user.id,
				manifesto: c.manifesto,
			}))}
			users={typedCandidates.map((c) => ({
				id: c.user.id,
				name: `${c.user.firstName} ${c.user.lastName}`.trim() || c.user.email,
				email: c.user.email,
			}))}
			onUpdate={handleUpdate}
			onDeleteCandidate={handleDeleteCandidate}
		/>
	);
}
