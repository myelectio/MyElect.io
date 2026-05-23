import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";
import {
	createCandidate,
	getCandidates,
	getClubMemberships,
	getElection,
	getPositions,
} from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { NewCandidateClientPage } from "./client-page";

export default async function NewCandidatePage({
	params,
}: PageProps<"/elections/[electionId]/positions/[positionId]/candidates/new">) {
	const { electionId, positionId } = await params;

	const api = await getServerApi();
	const [positionsResp, candidatesResp, election] = await Promise.all([
		getPositions(api, electionId),
		getCandidates(api, electionId, positionId),
		getElection(api, electionId),
	]);
	if (!election) return notFound();

	const positions = Array.isArray(positionsResp)
		? positionsResp
		: ((positionsResp as { data?: unknown[] }).data ?? []);
	const candidates = Array.isArray(candidatesResp)
		? candidatesResp
		: ((candidatesResp as { data?: unknown[] }).data ?? []);

	const position = (positions as { id: number; title: string }[]).find(
		(p) => `${p.id}` === positionId,
	);
	if (!position) return notFound();

	const memberships = await getClubMemberships(api, `${election.clubId}`);

	const taken = new Set(
		(candidates as { user: { id: number } }[]).map((c) => c.user.id),
	);

	async function handleSubmit(formData: { userId: number; manifesto: string }) {
		"use server";
		await createCandidate(
			await getServerApi(),
			electionId,
			positionId,
			formData,
		);
		revalidatePath(
			`/elections/${electionId}/positions/${positionId}/candidates`,
		);
		redirect(`/elections/${electionId}/positions/${positionId}/candidates`);
	}

	return (
		<NewCandidateClientPage
			electionId={electionId}
			election={election}
			positionId={positionId}
			position={position}
			users={memberships
				.filter((m) => !taken.has(m.user.id))
				.map((m) => ({
					id: m.user.id,
					name: `${m.user.firstName} ${m.user.lastName}`.trim() || m.user.email,
					email: m.user.email,
				}))}
			onSubmit={handleSubmit}
		/>
	);
}
