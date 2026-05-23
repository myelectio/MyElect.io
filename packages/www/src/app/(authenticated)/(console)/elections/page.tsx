import { IconPlus } from "@tabler/icons-react";
import Link from "next/link";
import ElectionCard from "@/components/election-card";
import { Button } from "@/components/ui/button";
import { getClubsAsAdmin, getElections } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";

export default async function ElectionsPage() {
	const api = await getServerApi();
	const [elections, isClubAdmin] = await Promise.all([
		getElections(api),
		getClubsAsAdmin(api).then((clubs) => clubs.length > 0),
	]);

	return (
		<div className="flex flex-col gap-y-8">
			<div className="flex flex-col lg:flex-row gap-y-4">
				<div className="flex-1">
					<h2 className="text-3xl font-semibold tracking-tight mb-2">
						Elections
					</h2>
					<p className="text-sm text-muted-foreground">
						View all ongoing, past, and upcoming elections.
					</p>
				</div>
				<div>
					{isClubAdmin && (
						<Button
							nativeButton={false}
							render={<Link href="/elections/new" />}
						>
							<IconPlus />
							Create election
						</Button>
					)}
				</div>
			</div>
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
				{!elections.length ? (
					<>No elections available.</>
				) : (
					elections.map((election) => (
						<ElectionCard
							key={election.id}
							election={election}
							href={`/elections/${election.id}`}
						/>
					))
				)}
			</div>
		</div>
	);
}
