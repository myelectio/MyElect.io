import { IconCalendar, IconClockOff, IconGraph } from "@tabler/icons-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { clubs } from "@/data/clubs";
import { elections } from "@/data/elections";
import { getServerAuth } from "@/lib/firebase/server-app";

export default async function ElectionClosedPage({
	params,
}: PageProps<"/elections/[electionId]/closed">) {
	const { electionId } = await params;
	const election = elections.find((e) => e.id === electionId)!;
	const club = clubs.find((c) => c.id === election.clubId)!;

	const { currentUser } = await getServerAuth();
	if (!currentUser) throw new Error();
	//   const roles = await getUserRoles(currentUser.uid);
	//   const admin = isClubAdmin(roles);
	const admin = true;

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

			{/* Actions */}
			<div className="justify-center">
				{/* <Link href={`/clubs/${election.clubId}`}>
					<Button variant="outline">Back to Club</Button>
				</Link> */}
				{admin && (
					<Button
						nativeButton={false}
						render={<Link href={`/elections/${electionId}/statistics`} />}
					>
						<IconGraph />
						View statistics
					</Button>
				)}
				{/* <Link href="/admin">
					<Button>Go to Dashboard</Button>
				</Link> */}
			</div>
		</div>
	);
}
