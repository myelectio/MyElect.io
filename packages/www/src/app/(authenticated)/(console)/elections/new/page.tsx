import { notFound, redirect } from "next/navigation";
import {
	createElection,
	getClubsAsAdmin,
	isClubAdminOf,
} from "@/lib/api/endpoints";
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
	redirect(`/elections/${election.id}/positions`);
};

export default async function NewElectionPage({
	searchParams: searchParamsPromise,
}: PageProps<"/elections/new">) {
	const searchParams = await searchParamsPromise;
	// biome-ignore lint/complexity/useLiteralKeys: ts(4111)
	const defaultClubId = (searchParams["club"] as string | undefined) ?? null;
	const api = await getServerApi();

	const adminClubs = await getClubsAsAdmin(api);
	if (adminClubs.length === 0) notFound();
	if (defaultClubId && !(await isClubAdminOf(api, defaultClubId))) notFound();

	const clubs = adminClubs;

	return (
		<div className="mx-auto flex w-full max-w-2xl flex-col gap-y-6">
			<div>
				<h2 className="text-3xl font-semibold tracking-tight mb-2">
					Create New Election
				</h2>
				<p className="text-sm text-muted-foreground">
					Fill in the details below to create a new voting event for your
					organisation.
				</p>
			</div>

			<NewElectionClientPage
				clubs={clubs}
				defaultClubId={defaultClubId}
				onSubmit={handleSubmit}
			/>
		</div>
	);
}
