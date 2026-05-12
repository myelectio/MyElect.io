import type { Club } from "@myelect.io/client";
import { IconSitemap } from "@tabler/icons-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { getElections } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { getElectionStatus } from "@/lib/elections";

export default async function ClubsSection({ clubs }: { clubs: Club[] }) {
	const api = await getServerApi();
	const elections = await getElections(api);
	return (
		<div>
			<div className="flex mb-4">
				<div className="flex-1">
					<h3 className="text-2xl font-semibold tracking-tight mb-2">Clubs</h3>
					<p className="text-sm text-muted-foreground">
						You have access to these clubs.
					</p>
				</div>

				<Button
					variant="outline"
					nativeButton={false}
					render={<Link href="/clubs" />}
				>
					<IconSitemap /> See all clubs
				</Button>
			</div>
			<div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
				{clubs.map((club) => {
					const clubElections = elections.filter((e) => e.clubId === club.id);
					const ongoing = clubElections.filter(
						(e) => getElectionStatus(e) === "ACTIVE",
					).length;
					const upcoming = clubElections.filter(
						(e) => getElectionStatus(e) === "PENDING",
					).length;
					const past = clubElections.filter(
						(e) => getElectionStatus(e) === "ENDED",
					).length;

					return (
						<Link key={club.id} href={`/clubs/${club.id}`}>
							<Card className="hover:bg-muted/50 transition-colors">
								<CardHeader>
									<CardTitle className="text-xl font-semibold tracking-tight">
										{club.shortName}
									</CardTitle>
									<CardDescription>{club.name}</CardDescription>
								</CardHeader>
								<CardContent className="flex gap-2 text-xs">
									<span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
										Ongoing: {ongoing}
									</span>
									<span className="bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full">
										Upcoming: {upcoming}
									</span>
									<span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
										Past: {past}
									</span>
								</CardContent>
							</Card>
						</Link>
					);
				})}
			</div>
		</div>
	);
}
