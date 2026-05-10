import { notFound } from "next/navigation";
import { ElectionStatisticsView } from "@/components/election-statistics-view";
import { StatisticsAccessDenied } from "@/components/statistics-access-denied";
import getServerApi from "@/lib/api/server";
import { getServerAuth } from "@/lib/firebase/server-app";
import { canManageElectionStatistics, getUserRoles } from "@/lib/roles";

export default async function ElectionStatisticsPage({
	params,
}: PageProps<"/elections/[electionId]/statistics">) {
	const { electionId } = await params;
	const api = await getServerApi();
	const election = await api.elections[":electionId"]
		.$get({ param: { electionId } })
		.then((response) =>
			response.status === 200 ? response.json() : notFound(),
		);

	if (!election) {
		throw new Error("Election not found.");
	}

	const { currentUser } = await getServerAuth();
	const userRoles = currentUser ? await getUserRoles(currentUser.uid) : [];

	if (!canManageElectionStatistics(userRoles, `${election.clubId}`)) {
		return <StatisticsAccessDenied backHref={`/elections/${electionId}`} />;
	}

	return (
		<ElectionStatisticsView
			backHref={`/elections/${electionId}`}
			electionId={electionId}
		/>
	);
}
