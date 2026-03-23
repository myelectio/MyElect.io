import Link from "next/link";
import ElectionCard from "@/components/election-card";
import { clubs } from "@/data/clubs";
import { elections } from "@/data/elections";

export default async function ClubPage({
	params,
}: PageProps<"/clubs/[clubId]">) {
	const { clubId } = await params;
	const club = clubs.find((e) => e.id === clubId)!;
	const clubElections = elections.filter((e) => e.clubId === clubId);

	const ongoingElections = clubElections.filter((e) => e.status === "Ongoing");
	const pastElections = clubElections.filter((e) => e.status === "Closed");
	const upcomingElections = clubElections.filter(
		(e) => e.status === "Upcoming",
	);

	const sections = [
		{ title: "Ongoing Elections", elections: ongoingElections },
		{ title: "Past Elections", elections: pastElections },
		{ title: "Upcoming Elections", elections: upcomingElections },
	];

	return (
		<div className="flex flex-col gap-y-8">
			<div>
				<h3 className="text-2xl font-semibold tracking-tight mb-2">
					{" "}
					{club.name}'s Elections
				</h3>
				<p className="text-sm text-muted-foreground">
					See all the voting elections that is managed by this club.
				</p>
			</div>

			{sections.map((s) => (
				<div key={s.title} className="flex flex-col gap-y-4">
					<h4 className="text-1xl font-semibold tracking-tight">{s.title}</h4>
					{s.elections.map((election) => {
						return (
							<Link key={election.id} href={`/elections/${election.id}`}>
								<ElectionCard election={election}></ElectionCard>
							</Link>
						);
					})}
					{!s.elections.length && <div className="text-sm text-muted-foreground">No elections found.</div>}
				</div>
			))}
		</div>
	);
}
