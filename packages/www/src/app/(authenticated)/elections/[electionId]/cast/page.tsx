import { notFound } from "next/navigation";
import getServerApi from "@/lib/api/server";
import { CastClientPage } from "./client-page";

export default async function Page({
	params,
}: PageProps<"/elections/[electionId]/cast">) {
	const { electionId } = await params;
	const api = await getServerApi();

	const [positions, candidates] = await Promise.all([
		api.elections[":electionId"].positions
			.$get({ param: { electionId } })
			.then((response) =>
				response.status === 200 ? response.json() : notFound(),
			),
		Promise.resolve([]), // api.elections.getCandidates({ electionId: electionIdInt }),
	]);

	return <CastClientPage positions={positions} candidates={candidates} />;
}
