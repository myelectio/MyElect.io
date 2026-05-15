import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";
import {
	createCandidate,
	getCandidates,
	getPositions,
	getUsers,
} from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { NewCandidateClientPage } from "./client-page";

export default async function NewCandidatePage({
	params,
}: PageProps<"/elections/[electionId]/positions/[positionId]/candidates/new">) {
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

	const position = (positions as { id: number; title: string }[]).find(
		(p) => `${p.id}` === positionId,
	);

	if (!position) return notFound();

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
		revalidatePath(`/elections/${electionId}/positions/${positionId}/edit`);
		redirect(`/elections/${electionId}/positions/${positionId}/edit`);
	}

	return (
		<NewCandidateClientPage
			electionId={electionId}
			positionId={positionId}
			positionTitle={position.title}
			users={(
				users as {
					id: number;
					firstName: string;
					lastName: string;
					email: string;
				}[]
			)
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
