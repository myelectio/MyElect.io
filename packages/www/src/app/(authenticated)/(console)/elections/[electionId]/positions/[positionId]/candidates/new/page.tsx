import { notFound } from "next/navigation";
import {
	getCandidates,
	getClubMemberships,
	getElection,
	getPositions,
} from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { createCandidateAction } from "./actions";
import { NewCandidateClientPage } from "./client-page";

export const dynamic = "force-dynamic";

export default async function NewCandidatePage({
	params,
}: PageProps<"/elections/[electionId]/positions/[positionId]/candidates/new">) {
	const { electionId, positionId } = await params;

	const api = await getServerApi();
	const [positions, candidates, election] = await Promise.all([
		getPositions(api, electionId),
		getCandidates(api, electionId, positionId),
		getElection(api, electionId),
	]);
	if (!election) return notFound();

	const position = (positions as { id: number; title: string }[]).find(
		(p) => `${p.id}` === positionId,
	);
	if (!position) return notFound();

	const memberships = await getClubMemberships(api, `${election.clubId}`);
	const taken = new Set(candidates.map((c) => c.userId));

	const handleSubmit = createCandidateAction.bind(
		undefined,
		electionId,
		positionId,
	);

	return (
		<NewCandidateClientPage
			electionId={electionId}
			election={election}
			position={position}
			users={memberships
				.filter((m) => !taken.has(m.user.id))
				.map((m) => ({
					id: m.user.id,
					name: `${m.user.firstName} ${m.user.lastName}`.trim() || m.user.email,
					email: m.user.email,
				}))}
			onSubmit={handleSubmit}
		/>
	);
}
