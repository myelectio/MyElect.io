import { ElectionStatisticsView } from "@/components/election-statistics-view";
import { StatisticsAccessDenied } from "@/components/statistics-access-denied";
import { getElection, isClubAdminOf } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";

export default async function ElectionStatisticsPage({
	params,
}: PageProps<"/elections/[electionId]/statistics">) {
	const { electionId } = await params;
	const api = await getServerApi();
	const election = await getElection(api, electionId);

	const canManageStatistics = await isClubAdminOf(api, `${election.clubId}`);

	if (!canManageStatistics)
		return <StatisticsAccessDenied backHref={`/elections/${electionId}`} />;

	return (
		<ElectionStatisticsView
			backHref={`/elections/${electionId}`}
			electionId={electionId}
		/>
	);
}
