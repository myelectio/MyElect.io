import { VotingInfoCard } from "@/components/voting-information";

export default async function VotingInformation() {
	return (
		<div>
			<h1 className="text-3xl text-center font-bold p-6 lg:p-8">
				Voting Information
			</h1>{" "}
			<VotingInfoCard />
		</div>
	);
}
