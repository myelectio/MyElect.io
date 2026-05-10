import { redirect } from "next/navigation";
import getServerApi from "@/lib/api/server";
import NewElectionClientPage from "./client-page";

const handleSubmit = async (json: {
	title: string;
	description: string;
	clubId: number;
}) => {
	"use server";

	const api = await getServerApi();
	const response = await api.elections.$post({ json });
	if (response.status !== 201) throw new Error();
	const body = await response.json();
	console.log(body);
	redirect(`/elections/${body.data.id}`);
};

export default async function NewElectionPage({
	searchParams: searchParamsPromise,
}: PageProps<"/elections/new">) {
	const searchParams = await searchParamsPromise;
	// biome-ignore lint/complexity/useLiteralKeys: ts(4111)
	const defaultClubId = (searchParams["club"] as string | undefined) ?? null;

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
					defaultClubId={defaultClubId}
					onSubmit={handleSubmit}
				/>
			</div>
		</div>
	);
}
