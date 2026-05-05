import { ElectionResultView } from "@/components/election-result-view";
import { Card, CardContent } from "@/components/ui/card";
import { elections, hasElectionEnded } from "@/data/elections";

export default async function ElectionResultPage({
	params,
}: PageProps<"/elections/[electionId]/result">) {
	const { electionId } = await params;
	const election = elections.find((item) => item.id === electionId);

	if (!election) {
		throw new Error("Election not found.");
	}

	if (!hasElectionEnded(election)) {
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
