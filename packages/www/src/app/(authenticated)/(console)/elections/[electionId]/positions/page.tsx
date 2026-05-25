import { revalidatePath } from "next/cache";
import { notFound } from "next/navigation";
import {
	deleteCandidate,
	deletePosition,
	getCandidates,
	getElection,
	getPositions,
	updateCandidate,
} from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { PositionsListClientPage } from "./client-page";

export const dynamic = "force-dynamic";

export default async function PositionsListPage({
	params,
}: PageProps<"/elections/[electionId]/positions">) {
	const { electionId } = await params;

	const api = await getServerApi();
	const [election, positions] = await Promise.all([
		getElection(api, electionId),
		getPositions(api, electionId),
	]);
	if (!election) notFound();

	const positionsWithCandidates = await Promise.all(
		positions.map(async (p) => ({
			...p,
			candidates: await getCandidates(api, electionId, `${p.id}`),
		})),
	);

	const totalCandidates = positionsWithCandidates.reduce(
		(sum, p) => sum + p.candidates.length,
		0,
	);

	async function handleDelete(positionId: string) {
		"use server";
		const api = await getServerApi();
		await deletePosition(api, electionId, positionId);
		revalidatePath(`/elections/${electionId}/positions`);
	}

	async function handleDeleteCandidate(positionId: string, userId: string) {
		"use server";
		const api = await getServerApi();
		await deleteCandidate(api, electionId, positionId, userId);
		revalidatePath(`/elections/${electionId}/positions`);
	}

	async function handleUpdateCandidate(
		positionId: string,
		userId: string,
		manifesto: string,
	) {
		"use server";
		const api = await getServerApi();
		await updateCandidate(api, electionId, positionId, userId, { manifesto });
		revalidatePath(`/elections/${electionId}/positions`);
	}

	return (
		<PositionsListClientPage
			electionId={electionId}
			election={election}
			positions={positionsWithCandidates}
			totalCandidates={totalCandidates}
			onDelete={handleDelete}
			onDeleteCandidate={handleDeleteCandidate}
			onUpdateCandidate={handleUpdateCandidate}
		/>
	);
}
