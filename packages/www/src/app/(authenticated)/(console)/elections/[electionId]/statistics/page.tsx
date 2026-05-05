import { ElectionStatisticsView } from "@/components/election-statistics-view";
import { StatisticsAccessDenied } from "@/components/statistics-access-denied";
import { elections } from "@/data/elections";
import { getServerAuth } from "@/lib/firebase/server-app";
import { canManageElectionStatistics, getUserRoles } from "@/lib/roles";

export default async function ElectionStatisticsPage({
	params,
}: PageProps<"/elections/[electionId]/statistics">) {
	const { electionId } = await params;
	const election = elections.find((item) => item.id === electionId);

	if (!election) {
		throw new Error("Election not found.");
	}

	const { currentUser } = await getServerAuth();
	const userRoles = currentUser ? await getUserRoles(currentUser.uid) : [];

	if (!canManageElectionStatistics(userRoles, election.clubId)) {
		return <StatisticsAccessDenied backHref={`/elections/${electionId}`} />;
	}

	return (
		<ElectionStatisticsView
			backHref={`/elections/${electionId}`}
			electionId={electionId}
		/>
	);
}
