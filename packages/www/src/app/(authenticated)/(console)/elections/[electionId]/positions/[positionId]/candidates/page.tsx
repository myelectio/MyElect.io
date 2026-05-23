import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";
import {
	deleteCandidate,
	getCandidates,
	getElection,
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
	const [election, positions, candidates] = await Promise.all([
		getElection(api, electionId),
		getPositions(api, electionId),
		getCandidates(api, electionId, positionId),
	]);
	if (!election) notFound();

	const position = positions.find((p) => `${p.id}` === positionId);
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
			election={election}
			positionId={positionId}
			position={position}
			candidates={candidates.map((c) => ({
				userId: c.user.id,
				manifesto: c.manifesto,
			}))}
			users={candidates.map((c) => ({
				id: c.user.id,
				name: `${c.user.firstName} ${c.user.lastName}`.trim() || c.user.email,
				email: c.user.email,
			}))}
			onUpdate={handleUpdate}
			onDeleteCandidate={handleDeleteCandidate}
		/>
	);
}
