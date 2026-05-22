"use client";

import {
	IconArrowLeft,
	IconCancel,
	IconDeviceFloppy,
	IconPencil,
	IconPlus,
	IconTrash,
} from "@tabler/icons-react";
import { useForm } from "@tanstack/react-form";
import Link from "next/link";
import { useTransition } from "react";
import { ConfirmationDialog } from "@/components/confirmation-dialog";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import {
	Field,
	FieldDescription,
	FieldGroup,
	FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { methodLabels } from "@/data/elections";

type Position = {
	id: number;
	title: string;
	method: "PREFERENTIAL" | "PLURALITY";
	winnersCount: number;
};

type Candidate = { userId: number; manifesto: string };
type UserOption = { id: number; name: string; email: string };

type Props = {
	electionId: string;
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
	electionId,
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
					render={<Link href={`/elections/${electionId}/positions`} />}
				>
					<IconArrowLeft /> Back
				</Button>
			</div>
			<div>
				<h2 className="text-3xl font-semibold tracking-tight mb-2">
					Edit position
				</h2>
				<p className="text-sm text-muted-foreground">
					Edit details for <strong>{position.title}</strong> and manage its
					candidates.
				</p>
			</div>

			<form
				action={(formData) => {
					form.handleSubmit(formData);
				}}
				className="flex flex-col gap-y-8"
			>
				<Card>
					<CardHeader>
						<CardTitle>Position details</CardTitle>
						<CardDescription>
							Edit the position name, voting method, and number of winners.
						</CardDescription>
					</CardHeader>
					<CardContent>
						<FieldGroup>
							<form.Field name="title">
								{(field) => (
									<Field>
										<FieldLabel htmlFor={field.name}>Position name</FieldLabel>
										<Input
											id={field.name}
											name={field.name}
											value={field.state.value}
											onChange={(e) => field.handleChange(e.target.value)}
											required
										/>
									</Field>
								)}
							</form.Field>
							<form.Field name="method">
								{(field) => (
									<Field>
										<FieldLabel htmlFor={field.name}>Voting method</FieldLabel>
										<Select
											items={methodLabels}
											value={field.state.value}
											onValueChange={(value) =>
												field.handleChange(value ?? "PLURALITY")
											}
										>
											<SelectTrigger>
												<SelectValue />
											</SelectTrigger>
											<SelectContent>
												<SelectGroup>
													<SelectItem value="PLURALITY">Plurality</SelectItem>
													<SelectItem value="PREFERENTIAL">
														Preferential
													</SelectItem>
												</SelectGroup>
											</SelectContent>
										</Select>
									</Field>
								)}
							</form.Field>
							<form.Field name="winnersCount">
								{(field) => (
									<Field>
										<FieldLabel htmlFor={field.name}>
											Number of winners
										</FieldLabel>
										<Input
											id={field.name}
											name={field.name}
											type="number"
											min="1"
											value={field.state.value}
											onChange={(e) => field.handleChange(e.target.value)}
										/>
										<FieldDescription>
											How many candidates can win this position.
										</FieldDescription>
									</Field>
								)}
							</form.Field>
						</FieldGroup>
					</CardContent>
				</Card>

				<div className="flex items-center justify-end gap-2">
					<Button
						variant="outline"
						type="button"
						nativeButton={false}
						render={<Link href={`/elections/${electionId}/positions`} />}
					>
						<IconCancel />
						Cancel
					</Button>
					<Button type="submit">
						<IconDeviceFloppy />
						Save changes
					</Button>
				</div>

				<Card>
					<CardHeader>
						<CardTitle>Candidates</CardTitle>
						<CardDescription>
							List of all candidates running for this position.
						</CardDescription>
					</CardHeader>
					<CardContent className="flex flex-col gap-y-4">
						{candidates.length === 0 ? (
							<p className="text-sm text-muted-foreground">
								No candidates yet.
							</p>
						) : (
							candidates.map((c) => {
								const user = userById.get(c.userId);
								return (
									<div
										key={c.userId}
										className="flex items-center justify-between gap-3 rounded-md border bg-muted/40 px-3 py-2"
									>
										<div className="min-w-0 flex-1">
											<p className="truncate text-sm font-medium">
												{user?.name ?? `User #${c.userId}`}
											</p>
											<p className="truncate text-xs text-muted-foreground">
												{user?.email ?? ""}
											</p>
										</div>
										<div className="flex shrink-0 items-center gap-1">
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
									</div>
								);
							})
						)}
						<Button
							type="button"
							variant="default"
							size="sm"
							className="self-start"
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
			</form>
		</div>
	);
}
