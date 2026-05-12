import { ElectionResultView } from "@/components/election-result-view";
import { Card, CardContent } from "@/components/ui/card";
import { getElection } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { getElectionStatus } from "@/lib/elections";

export default async function ElectionResultPage({
	params,
}: PageProps<"/elections/[electionId]/result">) {
	const { electionId } = await params;
	const api = await getServerApi();
	const election = await getElection(api, electionId);

	if (!election) {
		throw new Error("Election not found.");
	}

	if (getElectionStatus(election) !== "ENDED") {
		return (
			<Card>
				<CardContent className="py-12 text-center text-muted-foreground">
					Results will be available after voting ends.
				</CardContent>
			</Card>
		);
	}

	return (
		<ElectionResultView
			backHref={`/elections/${electionId}`}
			electionId={electionId}
		/>
	);
}
