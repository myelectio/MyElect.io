import { IconFileCheck } from "@tabler/icons-react";
import Link from "next/link";
import { ElectionInfoCard } from "@/components/election-information";
import { Button } from "@/components/ui/button";
import ElectionCard from "@/components/election-card";
import { elections } from "@/data/elections";

export default async function VotingInformation({
	params,
}: PageProps<"/elections/[electionId]">) {
	const { electionId } = await params;
	const election = elections.find((e) => e.id === electionId)!;
	return (
		<div className="flex flex-col gap-y-4">
			<h3 className="text-2xl font-semibold tracking-tight">Election</h3>
			<ElectionCard election={election}></ElectionCard>
			<ElectionInfoCard />
			<div>
				<Button
					nativeButton={false}
					render={<Link href={`/elections/${electionId}/cast`} />}
				>
					<IconFileCheck /> Cast
				</Button>
			</div>
		</div>
	);
}
