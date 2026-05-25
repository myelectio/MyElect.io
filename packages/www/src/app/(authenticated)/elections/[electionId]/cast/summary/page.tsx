import { getCandidates, getPositions } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { SummaryClient } from "./summary-client";

export const dynamic = "force-dynamic";

export default async ({
	params,
}: PageProps<"/elections/[electionId]/cast/summary">) => {
	const { electionId } = await params;

	const api = await getServerApi();
	const positions = await getPositions(api, electionId);
	const positionsWithCandidates = await Promise.all(
		positions.map(async (position) => {
			const candidates = await getCandidates(api, electionId, `${position.id}`);
			return {
				...position,
				candidates,
			};
		}),
	);

	return (
		<div className="flex min-h-full items-start justify-center py-8">
			<SummaryClient
				electionId={electionId}
				positions={positionsWithCandidates}
			/>
		</div>
	);
};
