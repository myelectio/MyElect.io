import type { ElectionStatus } from "@myelect.io/client";

type ElectionLike = {
	status: ElectionStatus;
	startedAt?: string | null | undefined;
	endedAt?: string | null | undefined;
};

export function getElectionStatus(election: ElectionLike): ElectionStatus {
	if (election.status === "ENDED") return "ENDED";

	const now = Date.now();
	const start = election.startedAt
		? new Date(election.startedAt).getTime()
		: null;
	const end = election.endedAt ? new Date(election.endedAt).getTime() : null;

	if (end !== null && now >= end) return "ENDED";
	if (start !== null && now < start) return "PENDING";
	return "ACTIVE";
}
