"use client";

import type { Election, ElectionPosition } from "@myelect.io/client";
import { IconArrowLeft, IconCancel, IconPlus } from "@tabler/icons-react";
import { useForm } from "@tanstack/react-form";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import {
	Field,
	FieldError,
	FieldGroup,
	FieldLabel,
} from "@/components/ui/field";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

type UserOption = { id: number; name: string; email: string };

type Props = {
	electionId: string;
	election: Pick<Election, "title">;
	position: Pick<ElectionPosition, "title">;
	users: UserOption[];
	onSubmit: (formData: { userId: number; manifesto: string }) => void;
};

export function NewCandidateClientPage({
	electionId,
	election,
	position,
	users,
	onSubmit,
}: Props) {
	const form = useForm({
		defaultValues: { userId: "", manifesto: "" },
		onSubmit: ({ value }) => {
			const userId = parseInt(value.userId, 10);
			if (!Number.isFinite(userId)) return;
			onSubmit({ userId, manifesto: value.manifesto });
		},
	});

	const userItems = users.map((u) => ({
		label: `${u.name} (${u.email})`,
		value: `${u.id}`,
	}));
	const hasNoUsers = userItems.length === 0;

	return (
		<div className="flex flex-col gap-y-6">
			<div>
				<Button
					variant="ghost"
					nativeButton={false}
					render={
						<Link href={`/elections/${electionId}/positions`} />
					}
				>
					<IconArrowLeft /> Back
				</Button>
			</div>
			<div>
				<h1 className="text-3xl font-semibold tracking-tight mb-2">
					Add candidate
				</h1>
				<p className="text-sm text-muted-foreground">
					Add a candidate running for <strong>{position.title}</strong> in{" "}
					<strong>{election.title}</strong>.
				</p>
			</div>

			<form
				action={(formData) => {
					form.handleSubmit(formData);
				}}
			>
				<Card>
					<CardHeader>
						<CardTitle>Candidate Details</CardTitle>
						<CardDescription>
							Pick the user running and write their manifesto.
						</CardDescription>
					</CardHeader>
					<CardContent>
						<FieldGroup>
							{hasNoUsers ? (
								<Field>
									<FieldLabel>Candidate</FieldLabel>
									<p className="text-sm italic text-muted-foreground">
										All eligible club members are already candidates for this
										position.
									</p>
								</Field>
							) : (
								<form.Field
									name="userId"
									validators={{
										onChange: ({ value }) =>
											value.trim().length === 0
												? "Candidate is required."
												: undefined,
									}}
								>
									{(field) => (
										<Field
											data-invalid={
												field.state.meta.errors.length > 0 || undefined
											}
										>
											<FieldLabel htmlFor={field.name}>Candidate</FieldLabel>
											<Select
												items={userItems}
												value={field.state.value || null}
												onValueChange={(value) =>
													field.handleChange(value ?? "")
												}
											>
												<SelectTrigger>
													<SelectValue placeholder="Select a user" />
												</SelectTrigger>
												<SelectContent>
													<SelectGroup>
														{userItems.map((item) => (
															<SelectItem key={item.value} value={item.value}>
																{item.label}
															</SelectItem>
														))}
													</SelectGroup>
												</SelectContent>
											</Select>
											<FieldError
												errors={field.state.meta.errors.map((error) =>
													typeof error === "string" ? { message: error } : error,
												)}
											/>
										</Field>
									)}
								</form.Field>
							)}
							<form.Field
								name="manifesto"
								validators={{
									onChange: ({ value }) =>
										value.trim().length === 0
											? "Manifesto is required."
											: undefined,
								}}
							>
								{(field) => (
									<Field
										data-invalid={
											field.state.meta.errors.length > 0 || undefined
										}
									>
										<FieldLabel htmlFor={field.name}>Manifesto</FieldLabel>
										<Textarea
											id={field.name}
											name={field.name}
											placeholder="Why should people vote for this candidate?"
											value={field.state.value}
											onChange={(e) => field.handleChange(e.target.value)}
											aria-invalid={field.state.meta.errors.length > 0}
											rows={6}
										/>
										<FieldError
											errors={field.state.meta.errors.map((error) =>
												typeof error === "string" ? { message: error } : error,
											)}
										/>
									</Field>
								)}
							</form.Field>
						</FieldGroup>
					</CardContent>
					<CardFooter className="justify-end gap-2">
						<Button
							variant="outline"
							type="button"
							nativeButton={false}
							render={
								<Link href={`/elections/${electionId}/positions`} />
							}
						>
							<IconCancel />
							Cancel
						</Button>
						<Button type="submit" disabled={hasNoUsers}>
							<IconPlus />
							Add candidate
						</Button>
					</CardFooter>
				</Card>
			</form>
		</div>
	);
}
