import { ProfileCard } from "@/components/profile-card";
import { CardDescription } from "@/components/ui/card";
import { VotingInfoCard } from "@/components/voting-information";

export default async function VotingInformation({
	params,
}: PageProps<"/dashboard/elections/[electionId]">) {
	const { electionId } = await params;
	return (
		<div>
			<h1 className="text-3xl text-center font-bold p-6 lg:p-8">
				Voting Information
			</h1>{" "}
			<VotingInfoCard />
		</div>
	);
}
