import "server-only";

import { cookies } from "next/headers";
import {
	type ElectionResult,
	results,
	type StatisticsVisibility,
} from "@/data/results";

const STATISTICS_VISIBILITY_COOKIE = "myelect_statistics_visibility";

type VisibilityOverrides = Partial<Record<string, StatisticsVisibility>>;

function parseVisibilityOverrides(
	value: string | undefined,
): VisibilityOverrides {
	if (!value) {
		return {};
	}

	try {
		const parsed: unknown = JSON.parse(value);
		if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
			return {};
		}

		return Object.fromEntries(
			Object.entries(parsed).filter(
				([, visibility]) =>
					visibility === "hidden" || visibility === "visible_to_voters",
			),
		);
	} catch {
		return {};
	}
}

async function getVisibilityOverrides() {
	const cookieStore = await cookies();
	return parseVisibilityOverrides(
		cookieStore.get(STATISTICS_VISIBILITY_COOKIE)?.value,
	);
}

export async function getElectionStatistics(
	electionId: string,
): Promise<ElectionResult | undefined> {
	const result = results.find((item) => item.electionId === electionId);

	if (!result) {
		return undefined;
	}

	const overrides = await getVisibilityOverrides();
	return {
		...result,
		statisticsVisibility: overrides[electionId] ?? result.statisticsVisibility,
	};
}

export async function setElectionStatisticsVisibility(
	electionId: string,
	visibility: StatisticsVisibility,
) {
	const cookieStore = await cookies();
	const overrides = await getVisibilityOverrides();
	const nextOverrides = {
		...overrides,
		[electionId]: visibility,
	};

	cookieStore.set(STATISTICS_VISIBILITY_COOKIE, JSON.stringify(nextOverrides), {
		httpOnly: true,
		path: "/",
		sameSite: "lax",
	});
}
