import {
	IconEdit,
	IconFileCheck,
	IconGraph,
	IconTrophy,
	IconUsersGroup,
} from "@tabler/icons-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import ElectionCard from "@/components/election-card";
import { ElectionInfoCard } from "@/components/election-information";
import { Button } from "@/components/ui/button";
import getServerApi from "@/lib/api/server";
import { getServerAuth } from "@/lib/firebase/server-app";
import { canManageElectionStatistics, getUserRoles } from "@/lib/roles";

export default async function VotingInformation({
	params,
}: PageProps<"/elections/[electionId]">) {
	const { electionId } = await params;
	const api = await getServerApi();
	const election = await api.elections[":electionId"]
		.$get({ param: { electionId } })
		.then((response) =>
			response.status === 200 ? response.json() : notFound(),
		);
	if (!election) throw new Error(); // TODO
	const { currentUser } = await getServerAuth();
	const userRoles = currentUser ? await getUserRoles(currentUser.uid) : [];
	const electionEnded = election.status === "ENDED";
	const canManageStatistics = canManageElectionStatistics(
		userRoles,
		`${election.clubId}`,
	);

	return (
		<div className="flex flex-col gap-y-8">
			<div className="flex flex-row items-center justify-between">
				<h2 className="text-3xl font-semibold tracking-tight">Election</h2>
				<div className="flex flex-row gap-2">
					<Button
						variant="outline"
						nativeButton={false}
						render={<Link href={`/elections/${electionId}/voters`} />}
					>
						<IconUsersGroup /> See voters
					</Button>
					<Button
						variant="outline"
						nativeButton={false}
						render={<Link href={`/elections/${electionId}/edit`} />}
					>
						<IconEdit /> Edit election
					</Button>
					{electionEnded && (
						<Button
							variant="outline"
							nativeButton={false}
							render={<Link href={`/elections/${electionId}/result`} />}
						>
							<IconTrophy /> See result
						</Button>
					)}
					{canManageStatistics && (
						<Button
							variant="outline"
							nativeButton={false}
							render={<Link href={`/elections/${electionId}/statistics`} />}
						>
							<IconGraph /> See demographics
						</Button>
					)}
					<Button
						nativeButton={false}
						render={<Link href={`/elections/${electionId}/cast`} />}
					>
						<IconFileCheck /> Cast your vote
					</Button>
				</div>
			</div>
			<ElectionCard election={election}></ElectionCard>
			<ElectionInfoCard />
		</div>
	);
}
