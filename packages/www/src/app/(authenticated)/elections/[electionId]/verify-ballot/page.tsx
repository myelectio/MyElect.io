import {
	getElectionCandidates,
	getElectionPositions,
	getUsers,
	verifyBallot,
} from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { TokenForm } from "./token-form";
import { VerifyResult } from "./verify-result";

export default async ({
	params,
	searchParams,
}: PageProps<"/elections/[electionId]/verify-ballot">) => {
	const { electionId } = await params;
	const { token } = await searchParams;
	const rawToken = Array.isArray(token) ? token[0] : token;

	if (!rawToken) {
		return (
			<div className="flex min-h-svh items-center justify-center p-8">
				<TokenForm electionId={electionId} />
			</div>
		);
	}

	const api = await getServerApi();

	let ballot: Awaited<ReturnType<typeof verifyBallot>> | null = null;
	let verifyError: string | null = null;

	try {
		ballot = await verifyBallot(api, electionId, rawToken);
	} catch (err) {
		verifyError =
			(err as { message?: string })?.message ??
			"Could not verify ballot. Please try again.";
	}

	if (verifyError || !ballot) {
		return (
			<div className="flex min-h-svh items-center justify-center p-8">
				<TokenForm
					electionId={electionId}
					{...(verifyError && { error: verifyError })}
				/>
			</div>
		);
	}

	const [positions, users] = await Promise.all([
		getElectionPositions(api, electionId),
		getUsers(api),
	]);

	const userMap = new Map(
		users.map((u) => [u.id, `${u.firstName} ${u.lastName}`]),
	);

	const positionsWithCandidates = await Promise.all(
		positions.map(async (position) => {
			const candidates = await getElectionCandidates(
				api,
				electionId,
				`${position.id}`,
			);
			return {
				...position,
				candidates: candidates.map((c) => ({
					...c,
					name: userMap.get(c.userId) ?? `Candidate ${c.userId}`,
				})),
			};
		}),
	);

	return (
		<div className="flex min-h-svh items-center justify-center p-8">
			<VerifyResult
				electionId={electionId}
				ballot={ballot}
				positions={positionsWithCandidates}
			/>
		</div>
	);
};
