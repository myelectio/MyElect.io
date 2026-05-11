"use server";

import { redirect } from "next/navigation";
import { castBallot, requestVotingToken } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";

export async function getVotingToken(
	electionId: string,
): Promise<{ token: string } | { error: string }> {
	const api = await getServerApi();
	try {
		const token = await requestVotingToken(api, electionId);
		return { token };
	} catch (status) {
		if (status === 409)
			return { error: "You have already voted in this election." };
		if (status === 403) return { error: "You are not a member of this club." };
		return { error: "The election is not currently active." };
	}
}

export async function submitBallot(
	electionId: string,
	token: string,
	answers: { positionId: number; candidateId: number }[],
): Promise<{ error: string }> {
	const api = await getServerApi();

	const votes = answers.map((a, i) => {
		const samePositionBefore = answers
			.slice(0, i)
			.filter((x) => x.positionId === a.positionId);
		return {
			ballotId: 0,
			positionId: a.positionId,
			candidateId: a.candidateId,
			preference: samePositionBefore.length + 1,
		};
	});

	const res = await castBallot(api, electionId, token, votes);
	if (res.status !== 201) {
		const body = await res.json().catch(() => null);
		return {
			error:
				(body as { message?: string } | null)?.message ??
				"Failed to submit ballot.",
		};
	}

	redirect(`/elections/${electionId}/cast/success`);
}
