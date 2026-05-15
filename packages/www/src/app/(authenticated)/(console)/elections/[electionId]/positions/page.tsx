import { revalidatePath } from "next/cache";
import { notFound } from "next/navigation";
import {
	deletePosition,
	getCandidates,
	getClub,
	getElection,
	getPositions,
	getUsers,
} from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { PositionsListClientPage } from "./client-page";

export default async function PositionsListPage({
	params,
}: PageProps<"/elections/[electionId]/positions">) {
	const { electionId } = await params;

	const api = await getServerApi();
	const [election, positionsResp, users] = await Promise.all([
		getElection(api, electionId),
		getPositions(api, electionId),
		getUsers(api),
	]);
	if (!election) notFound();

	const positions = Array.isArray(positionsResp)
		? positionsResp
		: ((positionsResp as { data?: unknown[] }).data ?? []);

	const typedPositions = positions as {
		id: number;
		title: string;
		method: string;
		winnersCount: number;
	}[];

	const userById = new Map(
		(
			users as {
				id: number;
				firstName: string;
				lastName: string;
				email: string;
			}[]
		).map((u) => [
			u.id,
			{
				id: u.id,
				name: `${u.firstName} ${u.lastName}`.trim() || u.email,
				email: u.email,
			},
		]),
	);

	const [club, candidatesPerPosition] = await Promise.all([
		getClub(api, `${election.clubId}`),
		Promise.all(
			typedPositions.map(async (p) => {
				const resp = await getCandidates(api, electionId, `${p.id}`);
				const list = Array.isArray(resp)
					? resp
					: ((resp as { data?: unknown[] }).data ?? []);
				return list as {
					user: {
						id: number;
						firstName: string;
						lastName: string;
						email: string;
					};
					manifesto: string;
				}[];
			}),
		),
	]);
	if (!club) notFound();

	const positionsWithCandidates = typedPositions.map((p, i) => ({
		...p,
		candidates: (candidatesPerPosition[i] ?? []).map((c) => {
			const user = userById.get(c.user.id);
			return {
				userId: c.user.id,
				name: user?.name ?? `User #${c.user.id}`,
				email: user?.email ?? "",
			};
		}),
	}));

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

	return (
		<PositionsListClientPage
			electionId={electionId}
			election={{
				title: election.title,
				description: election.description,
				status: election.status,
				startedAt: election.startedAt ?? null,
				endedAt: election.endedAt ?? null,
				clubName: club.name,
			}}
			positions={positionsWithCandidates}
			totalCandidates={totalCandidates}
			onDelete={handleDelete}
		/>
	);
}
