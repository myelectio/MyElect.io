"use client";

import type { Election, ElectionPosition } from "@myelect.io/client";
import {
	IconArrowLeft,
	IconPencil,
	IconPlus,
	IconTrash,
} from "@tabler/icons-react";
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
import { methodLabels } from "@/data/elections";

type Props = {
	electionId: string;
	election: Omit<Election, "canCastVote">;
	positions: ElectionPosition[];
	totalCandidates: number;
	onDelete: (positionId: string) => void;
};

export function PositionsListClientPage({
	electionId,
	election,
	positions,
	onDelete,
}: Props) {
	const [isPending, startTransition] = useTransition();

	return (
		<div className="flex flex-col gap-y-8">
			<div>
				<Button
					variant="ghost"
					nativeButton={false}
					render={<Link href={`/elections/${electionId}/edit`} />}
				>
					<IconArrowLeft /> Back
				</Button>
			</div>
			<div>
				<h2 className="text-3xl font-semibold tracking-tight mb-2">
					Manage positions
				</h2>
				<p className="text-sm text-muted-foreground">
					Manage the positions and candidates in{" "}
					<strong>{election.title}</strong>.
				</p>
			</div>
			<section className="flex flex-col gap-y-4">
				{positions.length === 0 ? (
					<Card>
						<CardContent className="flex flex-col items-center gap-4 py-4 text-center">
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
										<Badge variant="secondary">
											{methodLabels[position.method]}
										</Badge>
										<span>
											{position.winnersCount} winner
											{position.winnersCount === 1 ? "" : "s"}
										</span>
									</CardDescription>
									<CardAction>
										<div className="flex items-center gap-1">
											<Button
												variant="secondary"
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
													variant="destructive"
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
							variant="default"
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
		</div>
	);
}
