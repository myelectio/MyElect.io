import { redirect } from "next/navigation";
import { getElectionPositions } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";

export default async function Page({
	params,
}: PageProps<"/elections/[electionId]/cast">) {
	const { electionId } = await params;
	const api = await getServerApi();
	const positions = await getElectionPositions(api, electionId);
	const firstPosition = positions[0];
	if (!firstPosition) throw new Error();
	redirect(`/elections/${electionId}/cast/positions/${firstPosition.id}`);

	// const [positions, candidates] = await Promise.all([
	// 	api.elections[":electionId"].positions
	// 		.$get({ param: { electionId } })
	// 		.then((response) =>
	// 			response.status === 200 ? response.json() : notFound(),
	// 		),
	// 	Promise.resolve([]), // api.elections.getCandidates({ electionId: electionIdInt }),
	// ]);

	// return <CastClientPage positions={positions} candidates={candidates} />;
}
