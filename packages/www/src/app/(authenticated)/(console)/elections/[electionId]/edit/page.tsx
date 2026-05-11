import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getElection, updateElection } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { EditElectionClientPage } from "./client-page";

export default async function EditElectionPage({
	params,
}: PageProps<"/elections/[electionId]/edit">) {
	const { electionId } = await params;

	const api = await getServerApi();
	const election = await getElection(api, electionId);

	async function handleSubmit(formData: {
		title: string;
		description: string;
		startedAt?: string;
		endedAt?: string;
	}) {
		"use server";
		await updateElection(await getServerApi(), electionId, formData);
		revalidatePath(`/elections/${electionId}`);
		revalidatePath(`/elections/${electionId}/positions`);
		redirect(`/elections/${electionId}`);
	}

	return (
		<EditElectionClientPage
			electionId={electionId}
			defaultValues={{
				title: election.title,
				description: election.description,
				startedAt: election.startedAt ?? "",
				endedAt: election.endedAt ?? "",
			}}
			onSubmit={handleSubmit}
		/>
	);
}
