"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createCandidate } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";

export const createCandidateAction = async (
	electionId: string,
	positionId: string,
	formData: { userId: number; manifesto: string },
) => {
	try {
		await createCandidate(
			await getServerApi(),
			electionId,
			positionId,
			formData,
		);
	} catch (error) {
		if (error instanceof Error) throw { message: error.message };
		throw error;
	}
	revalidatePath(`/elections/${electionId}/positions`);
	redirect(`/elections/${electionId}/positions`);
};
