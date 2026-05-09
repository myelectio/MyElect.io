import type { ElectionStatus } from "@myelect.io/client";
import { IconPlus } from "@tabler/icons-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import ElectionCard from "@/components/election-card";
import { Button } from "@/components/ui/button";
import getServerApi from "@/lib/api/server";

const statusOrder = ["ACTIVE", "PENDING", "ENDED"] satisfies ElectionStatus[];

const sectionTitleMap: Record<string, string> = {
	Ongoing: "Ongoing Elections",
	Upcoming: "Upcoming Elections",
	Closed: "Past Elections",
};

export default async function ClubPage({
	params,
}: PageProps<"/clubs/[clubId]/elections">) {
	const { clubId } = await params;
	const api = await getServerApi();
	const [club, allElections] = await Promise.all([
		api.clubs[":clubId"]
			.$get({ param: { clubId: clubId } })
			.then((response) =>
				response.status === 200 ? response.json() : notFound(),
			),
		api.elections.$get().then((response) => response.json()),
	]);

	const clubElections = allElections.filter((e) => `${e.clubId}` === clubId);

	const sections = statusOrder.map((status) => ({
		title: sectionTitleMap[status],
		elections: clubElections.filter((e) => e.status === status),
	}));

	return (
		<div className="flex flex-col gap-y-8">
			{/* Heading */}
			<div className="flex">
				<div className="flex-1">
					<h2 className="text-3xl font-semibold tracking-tight mb-2">
						{club.name}'s Elections
					</h2>
					<p className="text-sm text-muted-foreground">
						See all elections that is managed by this club.
					</p>
				</div>
				<Button nativeButton={false} render={<Link href="/elections/new" />}>
					<IconPlus />
					Create new election
				</Button>
			</div>

			{/* Ongoing, Upcoming, and Past Elections */}
			{sections.map((section) => (
				<div key={section.title} className="flex flex-col gap-y-4">
					<h4 className="text-2xl font-semibold tracking-tight">
						{section.title}
					</h4>
					{section.elections.length === 0 ? (
						<p className="text-sm text-muted-foreground">No elections found.</p>
					) : (
						section.elections.map((election) =>
							election.status === "ENDED" ? (
								<Link
									key={election.id}
									href={`/elections/${election.id}/result`}
								>
									<ElectionCard election={election} />
								</Link>
							) : (
								<Link key={election.id} href={`/elections/${election.id}`}>
									<ElectionCard election={election} />
								</Link>
							),
						)
					)}
				</div>
			))}
		</div>
	);
}
