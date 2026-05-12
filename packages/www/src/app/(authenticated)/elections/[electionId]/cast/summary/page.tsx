import {
	getElectionCandidates,
	getElectionPositions,
	getUsers,
} from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { SummaryClient } from "./summary-client";

export default async ({
	params,
}: {
	params: Promise<{ electionId: string }>;
}) => {
	const { electionId } = await params;

	const api = await getServerApi();
	const [positions, users] = await Promise.all([
		getElectionPositions(api, electionId),
		getUsers(api),
	]);

	const userMap = new Map(
		users.map((u) => [u.id, `${u.firstName} ${u.lastName}`]),
	);

	const positionsWithCandidates = await Promise.all(
		positions.map(async (position) => {
			const candidates = await getElectionCandidates(
				api,
				electionId,
				`${position.id}`,
			);
			return {
				...position,
				candidates: candidates.map((c) => ({
					...c,
					name: userMap.get(c.userId) ?? `Candidate ${c.userId}`,
				})),
			};
		}),
	);

	return (
		<div className="flex min-h-full items-start justify-center py-12 px-4">
			<SummaryClient
				electionId={electionId}
				positions={positionsWithCandidates}
			/>
		</div>
	);
};
