import {
	IconCalendar,
	IconClockOff,
	IconGraph,
	IconTrophy,
} from "@tabler/icons-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { clubs } from "@/data/clubs";
import { elections, hasElectionEnded } from "@/data/elections";
import { results } from "@/data/results";
import { getServerAuth } from "@/lib/firebase/server-app";
import { canManageElectionStatistics, getUserRoles } from "@/lib/roles";

export default async function ElectionClosedPage({
	params,
}: PageProps<"/elections/[electionId]/closed">) {
	const { electionId } = await params;
	const election = elections.find((e) => e.id === electionId);
	if (!election) throw new Error(); // TODO
	const club = clubs.find((c) => c.id === election.clubId);
	if (!club) throw new Error(); // TODO

	const { currentUser } = await getServerAuth();
	const userRoles = currentUser ? await getUserRoles(currentUser.uid) : [];
	const result = results.find((item) => item.electionId === electionId);
	const electionEnded = hasElectionEnded(election);
	const canManageStatistics = canManageElectionStatistics(
		userRoles,
		election.clubId,
	);

	return (
		<div className="flex flex-col max-w-2xl mx-auto text-center gap-y-8">
			{/* Header */}
			<div className="flex flex-col gap-y-4">
				<div className="flex justify-center">
					<div className="bg-muted text-muted-foreground rounded-full p-4">
						<IconClockOff className="size-8" />
					</div>
				</div>
				<div>
					<h2 className="text-3xl font-semibold tracking-tight mb-2">
						Voting has ended
					</h2>
					<p className="text-muted-foreground">
						Thank you to everyone who participated.
					</p>
				</div>
			</div>

			{/* Election Info */}
			<Card>
				<CardHeader>
					<CardTitle className="text-base">Election Details</CardTitle>
				</CardHeader>
				<CardContent className="space-y-2 text-sm">
					<div className="flex justify-between gap-x-16 border-b pb-2">
						<span className="text-muted-foreground flex items-center gap-1 shrink-0">
							Election
						</span>
						<span className="font-medium">{election.title}</span>
					</div>
					<div className="flex justify-between gap-x-16 border-b pb-2">
						<span className="text-muted-foreground flex items-center gap-1 shrink-0">
							Club
						</span>
						<span className="font-medium">{club.name}</span>
					</div>
					<div className="flex justify-between gap-x-16 border-b pb-2">
						<span className="text-muted-foreground flex items-center gap-1 shrink-0">
							<IconCalendar className="size-4" /> Start Date
						</span>
						<span className="font-medium">{election.startDate}</span>
					</div>
					<div className="flex justify-between gap-x-16">
						<span className="text-muted-foreground flex items-center gap-1 shrink-0">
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
							const winner = position.candidates.find((c) => c.isWinner);
							if (!winner) throw new Error(); // TODO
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
			<div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
				{/* <Link href={`/clubs/${election.clubId}`}>
					<Button variant="outline">Back to Club</Button>
				</Link> */}
				{electionEnded && result && (
					<Button
						nativeButton={false}
						render={<Link href={`/elections/${electionId}/result`} />}
					>
						<IconTrophy />
						View result
					</Button>
				)}
				{canManageStatistics && (
					<Button
						variant="outline"
						nativeButton={false}
						render={<Link href={`/elections/${electionId}/statistics`} />}
					>
						<IconGraph />
						View demographics
					</Button>
				)}
				{/* <Link href="/admin">
					<Button>Go to Dashboard</Button>
				</Link> */}
			</div>
		</div>
	);
}
