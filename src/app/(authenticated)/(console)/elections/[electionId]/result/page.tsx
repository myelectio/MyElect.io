import { IconCalendar, IconClockOff, IconTrophy } from "@tabler/icons-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { clubs } from "@/data/clubs";
import { elections } from "@/data/elections";
// TODO: Replace with server action — getElectionResult(electionId)
import { results } from "@/data/results";
import { getServerAuth } from "@/lib/firebase/server-app";

export default async function ElectionClosedPage({
	params,
}: PageProps<"/elections/[electionId]/result">) {
	const { electionId } = await params;
	const election = elections.find((e) => e.id === electionId)!;
	const club = clubs.find((c) => c.id === election.clubId)!;

	const { currentUser } = await getServerAuth();
	if (!currentUser) throw new Error();
	//   const roles = await getUserRoles(currentUser.uid);
	//   const admin = isClubAdmin(roles);
	const admin = true;

	const result = results.find((r) => r.electionId === electionId);

	return (
		<div className="px-6 lg:px-8 py-6 space-y-6 max-w-2xl mx-auto">
			{/* Header */}
			<div className="text-center space-y-2 py-6">
				<div className="flex justify-center">
					<div className="bg-muted text-muted-foreground rounded-full p-4">
						<IconClockOff className="size-10" />
					</div>
				</div>
				<h1 className="text-3xl font-bold py-4">Voting Has Ended</h1>
				<p className="text-muted-foreground">
					This election is now closed. Thank you to everyone who participated.
				</p>
			</div>

			{/* Election Info */}
			<Card>
				<CardHeader>
					<CardTitle className="text-base">Election Details</CardTitle>
				</CardHeader>
				<CardContent className="space-y-4 text-sm">
					<div className="flex justify-between border-b pb-2">
						<span className="text-muted-foreground">Election</span>
						<span className="font-medium">{election.title}</span>
					</div>
					<div className="flex justify-between border-b pb-2">
						<span className="text-muted-foreground">Club</span>
						<span className="font-medium">{club.name}</span>
					</div>
					<div className="flex justify-between border-b pb-2">
						<span className="text-muted-foreground flex items-center gap-1">
							<IconCalendar className="size-4" /> Start Date
						</span>
						<span className="font-medium">{election.startDate}</span>
					</div>
					<div className="flex justify-between">
						<span className="text-muted-foreground flex items-center gap-1">
							<IconCalendar className="size-4" /> End Date
						</span>
						<span className="font-medium">{election.endDate}</span>
					</div>
				</CardContent>
			</Card>

			{/* Results */}
			{result && (
				<div className="space-y-4">
					<h2 className="text-xl font-semibold">Results</h2>
					<div className="space-y-3">
						{result.positions.map((position) => {
							const winner = position.candidates.find((c) => c.isWinner)!;
							const totalVotes = position.candidates.reduce(
								(sum, c) => sum + c.votes,
								0,
							);
							return (
								<Card key={position.positionId}>
									<CardHeader className="pb-2">
										<CardTitle className="text-sm text-muted-foreground font-medium">
											{position.positionTitle}
										</CardTitle>
									</CardHeader>
									<CardContent>
										<div className="flex items-center gap-3">
											<div className="bg-primary/10 text-primary rounded-full p-2">
												<IconTrophy className="size-5" />
											</div>
											<div className="flex-1">
												<p className="font-semibold text-base">{winner.name}</p>
												<p className="text-sm text-muted-foreground">
													{winner.votes} votes &middot;{" "}
													{Math.round((winner.votes / totalVotes) * 100)}%
												</p>
											</div>
										</div>
									</CardContent>
								</Card>
							);
						})}
					</div>
				</div>
			)}

			{/* Actions */}
			<div className="flex gap-3 justify-center py-4">
				<Link href={`/clubs/${election.clubId}`}>
					<Button variant="outline">Back to Club</Button>
				</Link>
				{admin && (
					<Link href={`/elections/${electionId}/statistics`}>
						<Button>View Statistics</Button>
					</Link>
				)}
				<Link href="/admin">
					<Button>Go to Dashboard</Button>
				</Link>
			</div>
		</div>
	);
}
