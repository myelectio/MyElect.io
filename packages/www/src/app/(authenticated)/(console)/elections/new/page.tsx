import { redirect } from "next/navigation";
import { createElection, getClubs } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import NewElectionClientPage from "./client-page";

const handleSubmit = async (json: {
	title: string;
	description: string;
	clubId: number;
}) => {
	"use server";

	const api = await getServerApi();
	const election = await createElection(api, json);
	redirect(`/elections/${election.id}`);
};

export default async function NewElectionPage({
	searchParams: searchParamsPromise,
}: PageProps<"/elections/new">) {
	const searchParams = await searchParamsPromise;
	// biome-ignore lint/complexity/useLiteralKeys: ts(4111)
	const defaultClubId = (searchParams["club"] as string | undefined) ?? null;
	const clubs = await getClubs(await getServerApi());

	return (
		<div className="flex flex-col gap-y-4">
			<div>
				<h2 className="text-3xl font-semibold tracking-tight mb-2">
					Create New Election
				</h2>
				<p className="text-sm text-muted-foreground">
					Use the form below to create a new voting event for your organisation.
				</p>
			</div>

			<div className="flex flex-col gap-y-4">
				<h4 className="text-xl font-semibold py-4">Election Details</h4>
				<NewElectionClientPage
					clubs={clubs}
					defaultClubId={defaultClubId}
					onSubmit={handleSubmit}
				/>
			</div>
		</div>
	);
}
