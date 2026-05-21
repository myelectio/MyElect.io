import { revalidatePath } from "next/cache";
import { notFound } from "next/navigation";
import {
	deletePosition,
	getCandidates,
	getElection,
	getPositions,
} from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { PositionsListClientPage } from "./client-page";

export default async function PositionsListPage({
	params,
}: PageProps<"/elections/[electionId]/positions">) {
	const { electionId } = await params;

	const api = await getServerApi();
	const [election, positionsResp] = await Promise.all([
		getElection(api, electionId),
		getPositions(api, electionId),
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

	const candidatesPerPosition = await Promise.all(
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
	);

	const positionsWithCandidates = typedPositions.map((p, i) => ({
		...p,
		candidates: (candidatesPerPosition[i] ?? []).map((c) => ({
			userId: c.user.id,
			name: `${c.user.firstName} ${c.user.lastName}`.trim() || c.user.email,
			email: c.user.email,
		})),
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
			election={election}
			positions={positionsWithCandidates}
			totalCandidates={totalCandidates}
			onDelete={handleDelete}
		/>
	);
}
