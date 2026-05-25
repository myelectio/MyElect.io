import {
	IconEdit,
	IconFileCheck,
	IconGraph,
	IconShieldCheck,
	IconTrophy,
} from "@tabler/icons-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import ElectionStatusBadge from "@/components/election-status-badge";
import { Button } from "@/components/ui/button";
import {
	getCandidates,
	getElection,
	getMyClubMembership,
	getPositions,
} from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import ElectionInformation from "./election-information";
import ElectionPositionCandidateList from "./election-position-candidate";
import { ElectionRules } from "./election-rules";

export default async function VotingInformation({
	params,
}: PageProps<"/elections/[electionId]">) {
	const { electionId } = await params;
	const api = await getServerApi();
	const election = await getElection(api, electionId);
	if (!election) notFound();
	const [positions, membership] = await Promise.all([
		getPositions(api, electionId),
		getMyClubMembership(api, `${election.clubId}`),
	]);
	const positionsWithCandidates = await Promise.all(
		positions.map(async (position) => ({
			...position,
			candidates: await getCandidates(api, electionId, `${position.id}`),
		})),
	);
	const isClubAdmin = membership?.role === "ADMIN";
	const canEditElection = isClubAdmin && election.status === "DRAFT";
	const canViewElectionStatistics = isClubAdmin;

	return (
		<div className="flex flex-col gap-y-8 mb-2">
			<div className="flex flex-wrap gap-4 items-center">
				<h1 className="text-3xl font-semibold tracking-tight">
					{election.title}
				</h1>
				<ElectionStatusBadge status={election.status} className="me-auto" />
				<div className="flex flex-wrap gap-2">
					{canEditElection && (
						<Button
							variant="outline"
							nativeButton={false}
							render={<Link href={`/elections/${electionId}/edit`} />}
						>
							<IconEdit /> Edit election
						</Button>
					)}
					{election.status === "ENDED" && (
						<Button
							variant="outline"
							nativeButton={false}
							render={<Link href={`/elections/${electionId}/results`} />}
						>
							<IconTrophy /> View result
						</Button>
					)}
					{canViewElectionStatistics && election.status === "ENDED" && (
						<Button
							variant="outline"
							nativeButton={false}
							render={<Link href={`/elections/${electionId}/demographics`} />}
						>
							<IconGraph /> View demographics
						</Button>
					)}
					{membership &&
						(election.status === "ACTIVE" || election.status === "ENDED") && (
							<Button
								variant="outline"
								nativeButton={false}
								render={
									<Link href={`/elections/${electionId}/verify-ballot`} />
								}
							>
								<IconShieldCheck /> Verify ballot
							</Button>
						)}
					{election.status === "ACTIVE" &&
						(election.canCastVote ? (
							<Button
								nativeButton={false}
								render={<Link href={`/elections/${electionId}/cast`} />}
							>
								<IconFileCheck /> Cast your vote
							</Button>
						) : (
							<Button disabled>
								<IconFileCheck /> You have voted
							</Button>
						))}
				</div>
			</div>
			<ElectionInformation election={election} />
			<ElectionRules />
			<ElectionPositionCandidateList
				positions={positionsWithCandidates}
				{...(canEditElection && {
					viewPositionsUrl: `./${electionId}/positions`,
					editPositionUrl: (positionId) =>
						`./${electionId}/positions/${positionId}/edit`,
				})}
			/>
		</div>
	);
}
