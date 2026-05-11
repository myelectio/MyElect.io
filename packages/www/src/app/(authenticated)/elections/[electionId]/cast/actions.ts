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
	} catch (err) {
		const message =
			(err as { message?: string })?.message ??
			"Failed to request voting token.";
		return { error: message };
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
