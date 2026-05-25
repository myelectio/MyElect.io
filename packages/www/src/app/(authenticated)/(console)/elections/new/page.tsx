import { redirect } from "next/navigation";
import { createElection, getClubsAsAdmin } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { getSearchParam } from "@/lib/utils";
import NewElectionClientPage from "./client-page";

const handleSubmit = async (json: {
	title: string;
	description: string;
	clubId: number;
	startedAt?: string;
	endedAt?: string;
}) => {
	"use server";

	const api = await getServerApi();
	const election = await createElection(api, json);
	redirect(`/elections/${election.id}/positions`);
};

export const dynamic = "force-dynamic";

export default async function NewElectionPage({
	searchParams,
}: PageProps<"/elections/new">) {
	const defaultClubId = getSearchParam(await searchParams, "club");
	const clubs = await getClubsAsAdmin(await getServerApi());

	return (
		<div className="flex flex-col gap-y-8">
			<div>
				<h1 className="text-3xl font-semibold tracking-tight mb-2">
					Create election
				</h1>
				<p className="text-sm text-muted-foreground">
					Fill out the details below to create a new election in your club.
				</p>
			</div>

			<NewElectionClientPage
				clubs={clubs}
				{...(defaultClubId && { defaultClubId })}
				onSubmit={handleSubmit}
			/>
		</div>
	);
}
