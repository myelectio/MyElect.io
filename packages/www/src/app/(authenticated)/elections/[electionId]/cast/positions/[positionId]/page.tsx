import {
	getElectionCandidates,
	getElectionPosition,
} from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { CandidateSelection } from "./candidate-selection";

export default async ({
	params,
}: PageProps<"/elections/[electionId]/cast/positions/[positionId]">) => {
	const { electionId, positionId } = await params;

	const api = await getServerApi();
	const position = await getElectionPosition(api, electionId, positionId);
	const candidates = await getElectionCandidates(api, electionId, positionId);

	return (
		<div className="flex flex-col mt-8 items-center mb-32 lg:mb-8">
			<h1>{position.title}</h1>
			<CandidateSelection
				votingMethod={position.method}
				candidates={candidates}
			/>
			{/* <CandidateSelector position={position} candidates={candidates} /> */}
		</div>
	);
};
