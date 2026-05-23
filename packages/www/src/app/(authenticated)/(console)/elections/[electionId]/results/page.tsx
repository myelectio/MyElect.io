import { notFound } from "next/navigation";
import { ElectionResultView } from "@/app/(authenticated)/(console)/elections/[electionId]/results/election-result-view";
import { Card, CardContent } from "@/components/ui/card";
import { getElection } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";

export default async function ElectionResultPage({
	params,
}: PageProps<"/elections/[electionId]/results">) {
	const { electionId } = await params;
	const api = await getServerApi();
	const election = await getElection(api, electionId);
	if (!election) notFound();
	if (election.status !== "ENDED")
		return (
			<Card>
				<CardContent className="py-12 text-center text-muted-foreground">
					Results will be available after voting ends.
				</CardContent>
			</Card>
		);

	return (
		<ElectionResultView
			backHref={`/elections/${electionId}`}
			election={election}
		/>
	);
}
