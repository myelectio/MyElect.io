import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";
import { createPosition, getElection } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { NewPositionClientPage } from "./client-page";

export const dynamic = "force-dynamic";

export default async function NewPositionPage({
	params,
}: PageProps<"/elections/[electionId]/positions/new">) {
	const { electionId } = await params;

	const election = await getElection(await getServerApi(), electionId);
	if (!election) notFound();

	async function handleSubmit(formData: {
		title: string;
		method: "PREFERENTIAL" | "PLURALITY";
		winnersCount: number;
	}) {
		"use server";
		try {
			await createPosition(await getServerApi(), electionId, formData);
		} catch (error) {
			if (error instanceof Error) throw { message: error.message };
			throw error;
		}
		revalidatePath(`/elections/${electionId}/positions`);
		redirect(`/elections/${electionId}/positions`);
	}

	return (
		<NewPositionClientPage
			electionId={electionId}
			electionTitle={election.title}
			onSubmit={handleSubmit}
		/>
	);
}
