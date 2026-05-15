import { getCandidates, getPositions } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { SummaryClient } from "./summary-client";

export default async ({
	params,
}: {
	params: Promise<{ electionId: string }>;
}) => {
	const { electionId } = await params;

	const api = await getServerApi();
	const [positions] = await Promise.all([getPositions(api, electionId)]);

	const positionsWithCandidates = await Promise.all(
		positions.map(async (position) => {
			const candidates = await getCandidates(api, electionId, `${position.id}`);
			return {
				...position,
				candidates: candidates.map((c) => ({
					...c,
					name: `${c.user.firstName} ${c.user.lastName}`,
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
