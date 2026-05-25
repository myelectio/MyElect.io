"use client";

import type {
	Election,
	ElectionCandidateWithId,
	ElectionPositionWithId,
} from "@myelect.io/client";
import {
	IconAbacus,
	IconArrowLeft,
	IconEye,
	IconFile,
	IconPencil,
	IconPlus,
	IconTrash,
} from "@tabler/icons-react";
import Link from "next/link";
import { useState, useTransition } from "react";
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
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { methodLabels } from "@/data/elections";
import { EditCandidateDialog } from "./edit-candidate-dialog";

type Props = {
	electionId: string;
	election: Omit<Election, "canCastVote">;
	positions: (Pick<
		ElectionPositionWithId,
		"id" | "title" | "method" | "winnersCount"
	> & {
		candidates: ElectionCandidateWithId[];
	})[];
	totalCandidates: number;
	onDelete: (positionId: string) => void;
	onDeleteCandidate: (positionId: string, userId: string) => void;
	onUpdateCandidate: (
		positionId: string,
		userId: string,
		manifesto: string,
	) => void;
};

export function PositionsListClientPage({
	electionId,
	election,
	positions,
	onDelete,
	onDeleteCandidate,
	onUpdateCandidate,
}: Props) {
	const [isPending, startTransition] = useTransition();

	return (
		<div className="flex flex-col gap-y-8">
			<div className="flex flex-wrap gap-2 items-center justify-between">
				<Button
					variant="ghost"
					nativeButton={false}
					render={<Link href={`/elections/${electionId}/edit`} />}
				>
					<IconArrowLeft /> Back
				</Button>
				<Button
					variant="outline"
					nativeButton={false}
					render={<Link href={`/elections/${electionId}`} />}
				>
					<IconFile /> Save and Go to Election Page
				</Button>
			</div>
			<div>
				<h1 className="text-3xl font-semibold tracking-tight mb-2">
					Manage positions
				</h1>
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
								No positions yet. Add the first position.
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
									<CardDescription className="flex flex-col gap-4">
										<div className="flex gap-1">
											<Badge variant="secondary">
												{methodLabels[position.method]}
											</Badge>
											<Badge variant="secondary">
												{position.winnersCount} winner
												{position.winnersCount === 1 ? "" : "s"}{" "}
											</Badge>
										</div>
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
								<CardContent className="flex flex-col gap-y-4">
									<div>
										{position.candidates.length === 0 ? (
											<span className="text-sm text-muted-foreground">
												No candidates added
											</span>
										) : (
											<div className="rounded-md border">
												<Table>
													<TableHeader>
														<TableRow>
															<TableHead className="w-48">Name</TableHead>
															<TableHead>Manifesto</TableHead>
															<TableHead className="w-0" />
														</TableRow>
													</TableHeader>
													<TableBody>
														{position.candidates.map((candidate) => (
															<TableRow key={candidate.userId}>
																<TableCell className="font-medium whitespace-nowrap align-top">
																	{candidate.user.firstName}{" "}
																	{candidate.user.lastName}
																</TableCell>
																<TableCell className="text-muted-foreground align-top">
																	{candidate.manifesto ? (
																		<ManifestoCell
																			manifesto={candidate.manifesto}
																		/>
																	) : (
																		<span className="italic">No manifesto</span>
																	)}
																</TableCell>
																<TableCell className="align-top">
																	<div className="flex justify-end gap-1">
																		<EditCandidateDialog
																			candidate={{
																				firstName: candidate.user.firstName,
																				lastName: candidate.user.lastName,
																				manifesto: candidate.manifesto,
																			}}
																			positionTitle={position.title}
																			onSubmit={(manifesto) =>
																				startTransition(() =>
																					onUpdateCandidate(
																						`${position.id}`,
																						`${candidate.userId}`,
																						manifesto,
																					),
																				)
																			}
																		>
																			<Button
																				variant="secondary"
																				size="sm"
																				type="button"
																				disabled={isPending}
																			>
																				<IconPencil />
																			</Button>
																		</EditCandidateDialog>
																		<ConfirmationDialog
																			title={`Remove ${candidate.user.firstName} ${candidate.user.lastName}?`}
																			description={`This will remove this candidate from "${position.title}". This action cannot be undone.`}
																			confirmLabel="Remove"
																			onConfirm={() =>
																				startTransition(() =>
																					onDeleteCandidate(
																						`${position.id}`,
																						`${candidate.userId}`,
																					),
																				)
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
																</TableCell>
															</TableRow>
														))}
													</TableBody>
												</Table>
											</div>
										)}
									</div>
									<Button
										type="button"
										variant="default"
										size="sm"
										className="self-start"
										nativeButton={false}
										render={
											<Link
												href={`/elections/${electionId}/positions/${position.id}/candidates/new`}
											/>
										}
									>
										<IconPlus />
										Add candidate
									</Button>
								</CardContent>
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

function ManifestoCell({ manifesto }: { manifesto: string }) {
	const [expanded, setExpanded] = useState(false);
	const isLong = manifesto.length > 180 || manifesto.split("\n").length > 3;

	return (
		<>
			<p
				className={
					expanded ? "whitespace-pre-wrap" : "line-clamp-3 whitespace-pre-wrap"
				}
			>
				{manifesto}
			</p>
			{isLong && (
				<button
					type="button"
					onClick={() => setExpanded((p) => !p)}
					className="mt-1 text-xs text-primary underline underline-offset-2 hover:no-underline"
				>
					{expanded ? "Show less" : "Show more"}
				</button>
			)}
		</>
	);
}
