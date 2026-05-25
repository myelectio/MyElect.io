import {
	IconEdit,
	IconFileCheck,
	IconGraph,
	IconShieldCheck,
	IconTrophy,
} from "@tabler/icons-react";
import { revalidatePath } from "next/cache";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { DeleteElectionButton } from "@/components/delete-election-button";
import ElectionStatusBadge from "@/components/election-status-badge";
import { RevertToDraftButton } from "@/components/revert-to-draft-button";
import { Button } from "@/components/ui/button";
import {
	deleteElection,
	getCandidates,
	getElection,
	getPositions,
	isClubAdminOf,
	updateElection,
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
	const positions = await getPositions(api, electionId);
	const positionsWithCandidates = await Promise.all(
		positions.map(async (position) => ({
			...position,
			candidates: await getCandidates(api, electionId, `${position.id}`),
		})),
	);
	const electionActive = election.status === "ACTIVE";
	const electionEnded = election.status === "ENDED";
	const electionPending = election.status === "PENDING";
	const electionDraft = election.status === "DRAFT";
	const canViewElectionStatistics = await isClubAdminOf(
		api,
		`${election.clubId}`,
	);

	async function handleRevertToDraft() {
		"use server";
		await updateElection(await getServerApi(), electionId, { status: "DRAFT" });
		revalidatePath(`/elections/${electionId}`);
	}

	async function handleDelete() {
		"use server";
		await deleteElection(await getServerApi(), electionId);
		revalidatePath("/elections");
		revalidatePath("/dashboard");
		redirect("/elections");
	}

	return (
		<div className="flex flex-col gap-y-8 mb-2">
			<div className="flex flex-col lg:flex-row lg:justify-between gap-4">
				<h1 className="text-3xl font-semibold tracking-tight inline-flex flex-wrap gap-4">
					{election.title}
					<ElectionStatusBadge
						status={election.status}
						className="align-center my-auto"
					/>
				</h1>
				<div className="flex gap-2">
					{canViewElectionStatistics && electionDraft && (
						<>
							<Button
								variant="outline"
								nativeButton={false}
								render={<Link href={`/elections/${electionId}/edit`} />}
							>
								<IconEdit /> Edit election
							</Button>
							<DeleteElectionButton onConfirm={handleDelete} />
						</>
					)}
					{canViewElectionStatistics && electionPending && (
						<RevertToDraftButton onConfirm={handleRevertToDraft} />
					)}
					{electionEnded && (
						<Button
							variant="outline"
							nativeButton={false}
							render={<Link href={`/elections/${electionId}/results`} />}
						>
							<IconTrophy /> View result
						</Button>
					)}
					{canViewElectionStatistics && electionEnded && (
						<Button
							variant="outline"
							nativeButton={false}
							render={<Link href={`/elections/${electionId}/demographics`} />}
						>
							<IconGraph /> View demographics
						</Button>
					)}
					{!electionDraft && (
						<Button
							variant="outline"
							nativeButton={false}
							render={<Link href={`/elections/${electionId}/verify-ballot`} />}
						>
							<IconShieldCheck /> Verify ballot
						</Button>
					)}
					{electionActive &&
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
				positionsWithCandidates={positionsWithCandidates}
			/>
		</div>
	);
}
