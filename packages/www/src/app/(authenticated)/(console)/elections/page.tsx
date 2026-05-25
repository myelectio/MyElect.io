import { IconPlus } from "@tabler/icons-react";
import Link from "next/link";
import ElectionCard from "@/components/election-card";
import { Button } from "@/components/ui/button";
import { getClubsAsAdmin, getElections } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";

export default async function ElectionsPage() {
	const api = await getServerApi();
	const [allElections, adminClubs] = await Promise.all([
		getElections(api),
		getClubsAsAdmin(api),
	]);
	const adminClubIds = new Set(adminClubs.map((c) => c.id));
	const isClubAdmin = adminClubIds.size > 0;
	const elections = allElections.filter(
		(e) => e.status !== "DRAFT" || adminClubIds.has(e.clubId),
	);

	return (
		<div className="flex flex-col gap-y-8">
			<div className="flex flex-col lg:flex-row gap-y-4">
				<div className="flex-1">
					<h1 className="text-3xl font-semibold tracking-tight mb-2">
						Elections
					</h1>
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
