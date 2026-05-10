import { notFound } from "next/navigation";
import { ElectionResultView } from "@/components/election-result-view";
import { Card, CardContent } from "@/components/ui/card";
import getServerApi from "@/lib/api/server";

export default async function DevElectionResultPage({
	params,
}: PageProps<"/dev/elections/[electionId]/result">) {
	if (process.env.NODE_ENV === "production") {
		notFound();
	}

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

	return (
		<main className="min-h-screen bg-background p-6">
			<div className="mx-auto max-w-7xl">
				{election.status === "ENDED" ? (
					<ElectionResultView
						backHref="/about"
						backLabel="Exit preview"
						electionId={electionId}
					/>
				) : (
					<Card>
						<CardContent className="py-12 text-center text-muted-foreground">
							Results will be available after voting ends.
						</CardContent>
					</Card>
				)}
			</div>
		</main>
	);
}
