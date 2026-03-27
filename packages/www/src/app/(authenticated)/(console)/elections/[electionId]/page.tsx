import {
	IconEdit,
	IconFileCheck,
	IconGraph,
	IconUsersGroup,
} from "@tabler/icons-react";
import Link from "next/link";
import ElectionCard from "@/components/election-card";
import { ElectionInfoCard } from "@/components/election-information";
import { Button } from "@/components/ui/button";
import { elections } from "@/data/elections";

export default async function VotingInformation({
	params,
}: PageProps<"/elections/[electionId]">) {
	const { electionId } = await params;
	const election = elections.find((e) => e.id === electionId);
	if (!election) throw new Error(); // TODO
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
					<Button
						variant="outline"
						nativeButton={false}
						render={<Link href={`/elections/${electionId}/statistics`} />}
					>
						<IconGraph /> See statistics
					</Button>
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
