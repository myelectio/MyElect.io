import { Button } from "@/components/ui/button";
import { ElectionInfoCard } from "@/components/election-information";
import { IconFileCheck } from "@tabler/icons-react";
import Link from "next/link";

export default async function VotingInformation({
	params,
}: PageProps<"/elections/[electionId]">) {
	const { electionId } = await params;
	return (
		<>
			<div className="mb-4">
				<h3 className="text-2xl font-semibold tracking-tight">Election</h3>
			</div>
			<div className="mb-4">
				<Button
					nativeButton={false}
					render={<Link href={`/elections/${electionId}/cast`} />}
				>
					<IconFileCheck /> Cast
				</Button>
			</div>

			<div className="mb-4">
				<ElectionInfoCard />
			</div>
		</>
	);
}
