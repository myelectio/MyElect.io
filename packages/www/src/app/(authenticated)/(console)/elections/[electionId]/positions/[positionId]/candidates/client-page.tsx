"use client";

import type {
	Election,
	ElectionCandidateWithId,
	ElectionPosition,
} from "@myelect.io/client";
import {
	IconArrowLeft,
	IconPencil,
	IconPlus,
	IconTrash,
} from "@tabler/icons-react";
import { useForm } from "@tanstack/react-form";
import Link from "next/link";
import { useTransition } from "react";
import { ConfirmationDialog } from "@/components/confirmation-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription } from "@/components/ui/card";
import {
	Item,
	ItemActions,
	ItemContent,
	ItemDescription,
	ItemGroup,
	ItemTitle,
} from "@/components/ui/item";

type Props = {
	electionId: string;
	election: Election;
	positionId: string;
	position: Pick<ElectionPosition, "title" | "method" | "winnersCount">;
	candidates: ElectionCandidateWithId[];
	onUpdate: (values: {
		title: string;
		method: "PREFERENTIAL" | "PLURALITY";
		winnersCount: number;
	}) => void;
	onDeleteCandidate: (userId: string) => void;
};

export function EditPositionClientPage({
	electionId,
	election,
	positionId,
	position,
	candidates,
	onUpdate,
	onDeleteCandidate,
}: Props) {
	const [isPending, startTransition] = useTransition();

	const form = useForm({
		defaultValues: {
			title: position.title,
			method: position.method,
			winnersCount: `${position.winnersCount}`,
		},
		onSubmit: ({ value }) =>
			onUpdate({
				title: value.title,
				method: value.method,
				winnersCount: parseInt(value.winnersCount, 10) || 1,
			}),
	});

	return (
		<div className="flex flex-col gap-y-8">
			<div>
				<Button
					variant="ghost"
					nativeButton={false}
					render={<Link href={`/elections/${electionId}/positions`} />}
				>
					<IconArrowLeft /> Back
				</Button>
			</div>
			<div>
				<h1 className="text-3xl font-semibold tracking-tight mb-2">
					Manage candidates
				</h1>
				<p className="text-sm text-muted-foreground">
					Manage candidates of <strong>{position.title}</strong> in {""}
					<strong>{election.title}</strong>
				</p>
			</div>

			<form
				action={(formData) => {
					form.handleSubmit(formData);
				}}
				className="flex flex-col gap-y-8"
			>
				{candidates.length === 0 ? (
					<Card>
						<CardContent className="flex flex-col items-center gap-4 py-4 text-center">
							<CardDescription>
								No candidates yet. Add the first candidate.
							</CardDescription>
							<Button
								type="button"
								nativeButton={false}
								render={
									<Link
										href={`/elections/${electionId}/positions/${positionId}/candidates/new`}
									/>
								}
							>
								<IconPlus />
								Add candidate
							</Button>
						</CardContent>
					</Card>
				) : (
					<div className="flex flex-col gap-y-4">
						{candidates.map((c) => {
							return (
								<ItemGroup key={c.userId}>
									<Item variant="outline" size="sm">
										<ItemContent>
											<ItemTitle>
												{c.user.firstName} {c.user.lastName}
											</ItemTitle>
											<ItemDescription>{c.manifesto}</ItemDescription>
										</ItemContent>
										<ItemActions>
											<div className="flex gap-1">
												<Button
													variant="secondary"
													size="sm"
													type="button"
													nativeButton={false}
													render={
														<Link
															href={`/elections/${electionId}/positions/${positionId}/candidates/${c.userId}/edit`}
														/>
													}
												>
													<IconPencil />
												</Button>
												<ConfirmationDialog
													title={`Remove ${c.user.firstName} ${c.user.lastName} as a candidate?`}
													confirmLabel="Remove"
													onConfirm={() => {
														startTransition(() => {
															onDeleteCandidate(`${c.userId}`);
														});
													}}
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
										</ItemActions>
									</Item>
								</ItemGroup>
							);
						})}
						<div className="flex items-center gap-3 self-start">
							<Button
								type="button"
								variant="default"
								nativeButton={false}
								render={
									<Link
										href={`/elections/${electionId}/positions/${positionId}/candidates/new`}
									/>
								}
							>
								<IconPlus />
								Add candidate
							</Button>
							<p className="text-xs text-muted-foreground">
								All changes are saved automatically.
							</p>
						</div>
					</div>
				)}
			</form>
		</div>
	);
}
