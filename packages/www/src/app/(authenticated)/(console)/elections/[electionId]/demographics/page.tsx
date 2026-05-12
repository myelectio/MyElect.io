import { ElectionStatisticsAccessDenied } from "@/components/election-statistics-access-denied";
import { ElectionStatisticsView } from "@/components/election-statistics-view";
import { getElection, isClubAdminOf } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";

export default async function ElectionStatisticsPage({
	params,
}: PageProps<"/elections/[electionId]/demographics">) {
	const { electionId } = await params;
	const api = await getServerApi();
	const election = await getElection(api, electionId);

	const canViewElectionStatistics = await isClubAdminOf(
		api,
		`${election.clubId}`,
	);

	if (!canViewElectionStatistics)
		return (
			<ElectionStatisticsAccessDenied backHref={`/elections/${electionId}`} />
		);

	return (
		<ElectionStatisticsView
			backHref={`/elections/${electionId}`}
			electionId={electionId}
		/>
	);
}
