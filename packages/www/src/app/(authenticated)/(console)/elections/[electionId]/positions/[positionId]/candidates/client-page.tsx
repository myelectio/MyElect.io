"use client";

import type { Election } from "@myelect.io/client";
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

type Position = {
	id: number;
	title: string;
	method: "PREFERENTIAL" | "PLURALITY";
	winnersCount: number;
};

type Candidate = { userId: number; manifesto: string };
type UserOption = { id: number; name: string; email: string };

type Props = {
	election: Election;
	positionId: string;
	position: Position;
	candidates: Candidate[];
	users: UserOption[];
	onUpdate: (values: {
		title: string;
		method: "PREFERENTIAL" | "PLURALITY";
		winnersCount: number;
	}) => void;
	onDeleteCandidate: (userId: string) => void;
};

export function EditPositionClientPage({
	election,
	positionId,
	position,
	candidates,
	users,
	onUpdate,
	onDeleteCandidate,
}: Props) {
	const [isPending, startTransition] = useTransition();
	const userById = new Map(users.map((u) => [u.id, u]));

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
					render={<Link href={`/elections/${election.id}/positions`} />}
				>
					<IconArrowLeft /> Back
				</Button>
			</div>
			<div>
				<h2 className="text-3xl font-semibold tracking-tight mb-2">
					Manage candidates
				</h2>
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
										href={`/elections/${election.id}/positions/${positionId}/candidates/new`}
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
							const user = userById.get(c.userId);
							return (
								<ItemGroup key={c.userId}>
									<Item variant="outline" size="sm">
										<ItemContent>
											<ItemTitle>{user?.name ?? `User #${c.userId}`}</ItemTitle>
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
															href={`/elections/${election.id}/positions/${positionId}/candidates/${c.userId}/edit`}
														/>
													}
												>
													<IconPencil />
												</Button>
												<ConfirmationDialog
													title={`Remove ${user?.name ?? `User #${c.userId}`} as a candidate?`}
													confirmLabel="Remove"
													onConfirm={() =>
														startTransition(() =>
															onDeleteCandidate(`${c.userId}`),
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
										</ItemActions>
									</Item>
								</ItemGroup>
							);
						})}
						<Button
							type="button"
							variant="default"
							className="self-start"
							nativeButton={false}
							render={
								<Link
									href={`/elections/${election.id}/positions/${positionId}/candidates/new`}
								/>
							}
						>
							<IconPlus />
							Add candidate
						</Button>
					</div>
				)}
			</form>
		</div>
	);
}
