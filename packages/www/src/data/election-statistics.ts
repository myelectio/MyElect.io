import "server-only";

import { type ElectionResult, results } from "@/data/results";

export async function getElectionStatistics(
	electionId: string,
): Promise<ElectionResult | undefined> {
	return results.find((item) => item.electionId === electionId);
}
