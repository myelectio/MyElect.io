"use server";

import type { Election } from "@myelect.io/client";
import { refresh } from "next/cache";
import { updateElection } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";

export const scheduleElectionAction = async (
	electionId: string,
	data: {
		[K in "startedAt" | "endedAt"]: NonNullable<Election[K]>;
	},
) => {
	try {
		await updateElection(await getServerApi(), electionId, {
			...data,
			status: "PENDING",
		});
	} catch (error) {
		if (error instanceof Error) throw { message: error.message };
		throw error;
	}
	refresh();
};
