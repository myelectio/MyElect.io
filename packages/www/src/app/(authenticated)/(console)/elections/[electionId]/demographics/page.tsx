import { notFound } from "next/navigation";
import { ElectionDemographicsAccessDenied } from "@/components/election-demographics-access-denied";
import { ElectionDemographicsView } from "@/components/election-demographics-view";
import { getElection, isClubAdminOf } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";

export default async function ElectionStatisticsPage({
	params,
}: PageProps<"/elections/[electionId]/demographics">) {
	const { electionId } = await params;
	const api = await getServerApi();
	const election = await getElection(api, electionId);
	if (!election) notFound();
	const canViewElectionStatistics = await isClubAdminOf(
		api,
		`${election.clubId}`,
	);

	if (!canViewElectionStatistics)
		return (
			<ElectionDemographicsAccessDenied backHref={`/elections/${electionId}`} />
		);

	if (election.status !== "ENDED")
		return (
			<ElectionDemographicsAccessDenied
				backHref={`/elections/${electionId}`}
				description="Election demographic statistics are available once voting has ended."
			/>
		);

	return (
		<ElectionDemographicsView
			backHref={`/elections/${electionId}`}
			electionId={electionId}
		/>
	);
}
