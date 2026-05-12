"use client";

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
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { IconCancel } from "@tabler/icons-react";

type UserOption = { id: number; name: string; email: string };

type Props = {
	electionId: string;
	positionId: string;
	positionTitle: string;
	users: UserOption[];
	onSubmit: (formData: { userId: number; manifesto: string }) => void;
};

export function NewCandidateClientPage({
	electionId,
	positionId,
	positionTitle,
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

	return (
		<div className="mx-auto flex w-full max-w-2xl flex-col gap-y-6">
			<div>
				<h2 className="text-3xl font-semibold tracking-tight mb-2">
					Add Candidate
				</h2>
				<p className="text-sm text-muted-foreground">
					Add a candidate running for <strong>{positionTitle}</strong>.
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
							<form.Field name="userId">
								{(field) => (
									<Field>
										<FieldLabel htmlFor={field.name}>Candidate</FieldLabel>
										<Select
											items={userItems}
											value={field.state.value || null}
											onValueChange={(value) => field.handleChange(value ?? "")}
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
									</Field>
								)}
							</form.Field>
							<form.Field name="manifesto">
								{(field) => (
									<Field>
										<FieldLabel htmlFor={field.name}>Manifesto</FieldLabel>
										<Textarea
											id={field.name}
											name={field.name}
											placeholder="Why should people vote for this candidate?"
											value={field.state.value}
											onChange={(e) => field.handleChange(e.target.value)}
											rows={6}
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
								<Link
									href={`/elections/${electionId}/positions/${positionId}/edit`}
								/>
							}
						>
							<IconCancel />
							Cancel
						</Button>
						<Button type="submit">Add Candidate</Button>
					</CardFooter>
				</Card>
			</form>
		</div>
	);
}
