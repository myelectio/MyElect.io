import type { BallotData } from "@myelect.io/client";
import { verifyBallot } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { TokenForm } from "./token-form";
import { VerifyResult } from "./verify-result";

export const dynamic = "force-dynamic";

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

	let ballot: BallotData | null = null;
	let verifyError: string | null = null;

	try {
		ballot = await verifyBallot(api, electionId, rawToken);
	} catch (err) {
		verifyError =
			err instanceof Error
				? err.message
				: "Could not verify ballot. Please try again.";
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

	return (
		<div className="flex min-h-svh items-center justify-center p-8">
			<VerifyResult api={api} electionId={electionId} ballot={ballot} />
		</div>
	);
};
