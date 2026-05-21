"use client";

import type { Election, ElectionStatus } from "@myelect.io/client";
import {
	IconCheck,
	IconPencil,
	IconPlus,
	IconTrash,
} from "@tabler/icons-react";
import { format } from "date-fns";
import Link from "next/link";
import { useTransition } from "react";
import { ConfirmationDialog } from "@/components/confirmation-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardAction,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

type CandidateSummary = {
	userId: number;
	name: string;
	email: string;
};

type Position = {
	id: number;
	title: string;
	method: string;
	winnersCount: number;
	candidates: CandidateSummary[];
};

type Props = {
	electionId: string;
	election: Omit<Election, "canCastVote">;
	positions: Position[];
	totalCandidates: number;
	onDelete: (positionId: string) => void;
};

const statusVariant: Record<
	ElectionStatus,
	"default" | "secondary" | "outline"
> = {
	DRAFT: "secondary",
	PENDING: "secondary",
	ACTIVE: "default",
	ENDED: "outline",
};

function formatDateTime(value: string | null) {
	if (!value) return "—";
	const d = new Date(value);
	if (Number.isNaN(d.getTime())) return "—";
	return format(d, "PPP p");
}

export function PositionsListClientPage({
	electionId,
	election,
	positions,
	totalCandidates,
	onDelete,
}: Props) {
	const [isPending, startTransition] = useTransition();

	return (
		<div className="mx-auto flex w-full max-w-4xl flex-col gap-y-8">
			<div>
				<h2 className="text-3xl font-semibold tracking-tight mb-1">
					{election.title}
				</h2>
				<p className="text-sm text-muted-foreground">
					Manage the positions and candidates being voted on in this election.
				</p>
			</div>
			<section className="flex flex-col gap-y-4">
				<div>
					<h3 className="text-xl font-semibold tracking-tight">Overview</h3>
					<p className="text-sm text-muted-foreground">
						General information about this election.
					</p>
				</div>

				<Card>
					<CardHeader>
						<CardDescription>
							{election.description ? (
								<p className="text-sm">{election.description}</p>
							) : (
								<p className="text-sm text-muted-foreground italic">
									No description.
								</p>
							)}
						</CardDescription>
						<CardAction>
							<Badge variant={statusVariant[election.status]}>
								{election.status}
							</Badge>
						</CardAction>
					</CardHeader>
					<CardContent className="flex flex-col gap-y-5">
						<Separator />
						<div className="grid grid-cols-2 gap-x-4 gap-y-5 text-sm md:grid-cols-4">
							<div>
								<p className="text-xs text-muted-foreground mb-1">Start</p>
								<p className="font-medium">
									{election.startedAt
										? formatDateTime(election.startedAt)
										: "Unset"}
								</p>
							</div>
							<div>
								<p className="text-xs text-muted-foreground mb-1">End</p>
								<p className="font-medium">
									{election.endedAt
										? formatDateTime(election.endedAt)
										: "Unset"}
								</p>
							</div>
							<div>
								<p className="text-xs text-muted-foreground mb-1">Positions</p>
								<p className="font-medium">{positions.length}</p>
							</div>
							<div>
								<p className="text-xs text-muted-foreground mb-1">Candidates</p>
								<p className="font-medium">{totalCandidates}</p>
							</div>
						</div>
						{!!totalCandidates && (
							<>
								<Separator />
								<div className="flex flex-col gap-y-4">
									{positions
										.filter((p) => p.candidates.length)
										.map((position) => (
											<div key={position.id}>
												<p className="text-xs text-muted-foreground mb-2">
													{position.title}
												</p>
												<div className="flex flex-wrap gap-1.5">
													{position.candidates.map((c) => (
														<Badge key={c.userId} variant="outline">
															{c.name}
														</Badge>
													))}
												</div>
											</div>
										))}
								</div>
							</>
						)}
					</CardContent>
				</Card>
			</section>

			<section className="flex flex-col gap-y-3">
				<div>
					<h3 className="text-xl font-semibold tracking-tight">Positions</h3>
					<p className="text-sm text-muted-foreground">
						Add positions and assign candidates to each.
					</p>
				</div>

				{positions.length === 0 ? (
					<Card>
						<CardContent className="flex flex-col items-center gap-3 py-10 text-center">
							<CardDescription>
								No positions yet. Add the first position to start the setup.
							</CardDescription>
							<Button
								type="button"
								nativeButton={false}
								render={
									<Link href={`/elections/${electionId}/positions/new`} />
								}
							>
								<IconPlus />
								Add position
							</Button>
						</CardContent>
					</Card>
				) : (
					<div className="flex flex-col gap-y-4">
						{positions.map((position) => (
							<Card key={position.id}>
								<CardHeader>
									<CardTitle>{position.title}</CardTitle>
									<CardDescription className="flex items-center gap-2">
										<Badge variant="secondary">{position.method}</Badge>
										<span>
											{position.winnersCount} winner
											{position.winnersCount === 1 ? "" : "s"}
										</span>
									</CardDescription>
									<CardAction>
										<div className="flex items-center gap-1">
											<Button
												variant="ghost"
												size="sm"
												type="button"
												nativeButton={false}
												render={
													<Link
														href={`/elections/${electionId}/positions/${position.id}/edit`}
													/>
												}
											>
												<IconPencil />
											</Button>
											<ConfirmationDialog
												title={`Delete position "${position.title}"?`}
												description="This will permanently remove the position and any candidates assigned to it. This action cannot be undone."
												confirmLabel="Delete"
												onConfirm={() =>
													startTransition(() => onDelete(`${position.id}`))
												}
											>
												<Button
													variant="ghost"
													size="sm"
													type="button"
													disabled={isPending}
												>
													<IconTrash />
												</Button>
											</ConfirmationDialog>
										</div>
									</CardAction>
								</CardHeader>
							</Card>
						))}

						<Button
							type="button"
							variant="outline"
							className="self-start"
							nativeButton={false}
							render={<Link href={`/elections/${electionId}/positions/new`} />}
						>
							<IconPlus />
							Add position
						</Button>
					</div>
				)}
			</section>

			<Separator />

			<div className="flex items-center justify-end">
				<Button
					type="button"
					nativeButton={false}
					render={<Link href={`/elections/${electionId}`} />}
				>
					<IconCheck />
					Done
				</Button>
			</div>
		</div>
	);
}
