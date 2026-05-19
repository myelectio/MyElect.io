import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";
import {
	getCandidates,
	getPositions,
	getUsers,
	updateCandidate,
} from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { EditCandidateClientPage } from "./client-page";

export default async function EditCandidatePage({
	params,
}: PageProps<"/elections/[electionId]/positions/[positionId]/candidates/[userId]/edit">) {
	const { electionId, positionId, userId } = await params;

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
	const candidate = (
		candidates as { user: { id: number }; manifesto: string }[]
	).find((c) => `${c.user.id}` === userId);
	const user = (
		users as {
			id: number;
			firstName: string;
			lastName: string;
			email: string;
		}[]
	).find((u) => `${u.id}` === userId);

	if (!position || !candidate || !user) return notFound();

	async function handleSubmit(formData: { manifesto: string }) {
		"use server";
		await updateCandidate(
			await getServerApi(),
			electionId,
			positionId,
			userId,
			formData,
		);
		revalidatePath(`/elections/${electionId}/positions/${positionId}/edit`);
		redirect(`/elections/${electionId}/positions/${positionId}/edit`);
	}

	return (
		<EditCandidateClientPage
			electionId={electionId}
			positionId={positionId}
			positionTitle={position.title}
			candidate={{
				name: `${user.firstName} ${user.lastName}`.trim() || user.email,
				email: user.email,
				manifesto: candidate.manifesto,
			}}
			onSubmit={handleSubmit}
		/>
	);
}
