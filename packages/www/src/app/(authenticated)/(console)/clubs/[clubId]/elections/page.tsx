import type { ElectionStatus } from "@myelect.io/client";
import { IconPlus } from "@tabler/icons-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import ElectionCard from "@/components/election-card";
import { Button } from "@/components/ui/button";
import { getClub, getClubElections, isClubAdminOf } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";

const sectionTitleMap: Record<ElectionStatus, string> = {
	ACTIVE: "Ongoing elections",
	PENDING: "Upcoming elections",
	ENDED: "Past elections",
	DRAFT: "Draft elections",
};

export const dynamic = "force-dynamic";

export default async function ClubPage({
	params,
}: PageProps<"/clubs/[clubId]/elections">) {
	const { clubId } = await params;
	const api = await getServerApi();
	const [club, clubElections, isClubAdmin] = await Promise.all([
		getClub(api, clubId),
		getClubElections(api, clubId),
		isClubAdminOf(api, clubId),
	]);
	if (!club) notFound();

	const statusOrder: ElectionStatus[] = isClubAdmin
		? ["ACTIVE", "PENDING", "ENDED", "DRAFT"]
		: ["ACTIVE", "PENDING", "ENDED"];
	const sections = statusOrder.map((status) => ({
		title: sectionTitleMap[status],
		elections: clubElections.filter((e) => e.status === status),
	}));

	return (
		<div className="flex flex-col gap-y-8">
			{/* Heading */}
			<div className="flex">
				<div className="flex-1">
					<h1 className="text-3xl font-semibold tracking-tight mb-2">
						{club.name}'s Elections
					</h1>
					<p className="text-sm text-muted-foreground">
						View all elections managed by this club.
					</p>
				</div>
				{isClubAdmin && (
					<Button
						nativeButton={false}
						render={<Link href={`/elections/new?club=${clubId}`} />}
					>
						<IconPlus />
						Create election
					</Button>
				)}
			</div>

			{/* Ongoing, Upcoming, and Past Elections */}
			{sections.map((section) => (
				<div key={section.title} className="flex flex-col gap-y-4">
					<h2 className="text-2xl font-semibold tracking-tight">
						{section.title}
					</h2>
					{section.elections.length === 0 ? (
						<p className="text-sm text-muted-foreground">No elections found.</p>
					) : (
						section.elections.map((election) => (
							<ElectionCard
								key={election.id}
								election={election}
								href={
									election.status === "ENDED"
										? `/elections/${election.id}/results`
										: `/elections/${election.id}`
								}
							/>
						))
					)}
				</div>
			))}
		</div>
	);
}
