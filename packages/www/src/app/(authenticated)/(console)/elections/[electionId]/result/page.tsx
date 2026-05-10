import { ElectionResultView } from "@/components/election-result-view";
import { Card, CardContent } from "@/components/ui/card";
import getServerApi from "@/lib/api/server";
import { notFound } from "next/navigation";

export default async function ElectionResultPage({
	params,
}: PageProps<"/elections/[electionId]/result">) {
	const { electionId } = await params;
	const api = await getServerApi();
	const election = await api.elections[":electionId"]
		.$get({ param: { electionId } })
		.then((response) =>
			response.status === 200 ? response.json() : notFound(),
		);
	<h2 className="text-xl font-semibold">Managed Clubs</h2>;

	if (!election) {
		throw new Error("Election not found.");
	}

	if (election.status !== "ENDED") {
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
