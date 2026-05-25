"use client";

import type { Election } from "@myelect.io/client";
import {
	IconArrowLeft,
	IconCancel,
	IconDeviceFloppy,
	IconListDetails,
} from "@tabler/icons-react";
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
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type Props = {
	electionId: string;
	election: Pick<Election, "title">;
	defaultValues: {
		title: string;
		description: string;
		startedAt: string;
		endedAt: string;
	};
	onSubmit: (formData: {
		title: string;
		description: string;
		startedAt?: string;
		endedAt?: string;
	}) => void;
};

export function EditElectionClientPage({
	electionId,
	election,
	defaultValues,
	onSubmit,
}: Props) {
	const form = useForm({
		defaultValues,
		onSubmit: ({ value }) =>
			onSubmit({
				title: value.title,
				description: value.description,
				...(value.startedAt ? { startedAt: value.startedAt } : {}),
				...(value.endedAt ? { endedAt: value.endedAt } : {}),
			}),
	});

	return (
		<div className="flex flex-col gap-y-8">
			<div>
				<Button
					variant="ghost"
					nativeButton={false}
					render={<Link href={`/elections/${electionId}`} />}
				>
					<IconArrowLeft /> Back
				</Button>
			</div>
			<div>
				<div className="flex flex-wrap items-center justify-between gap-2 mb-2">
					<h1 className="text-3xl font-semibold tracking-tight">
						Edit election
					</h1>
					<Button
						variant="outline"
						nativeButton={false}
						render={<Link href={`/elections/${electionId}/positions`} />}
					>
						<IconListDetails /> Manage positions
					</Button>
				</div>
				<p className="text-sm text-muted-foreground">
					Update the details and schedule of <strong>{election.title}</strong>.
				</p>
			</div>

			<form action={() => form.handleSubmit()}>
				<Card>
					<CardHeader>
						<CardTitle>Election details</CardTitle>
						<CardDescription>
							Name, description, and schedule for this election.
						</CardDescription>
					</CardHeader>
					<CardContent>
						<FieldGroup>
							<form.Field name="title">
								{(field) => (
									<Field>
										<FieldLabel htmlFor={field.name}>Election name</FieldLabel>
										<Input
											id={field.name}
											name={field.name}
											value={field.state.value}
											onChange={(e) => field.handleChange(e.target.value)}
										/>
									</Field>
								)}
							</form.Field>

							<form.Field
								name="description"
								validators={{
									onChange: ({ value }) =>
										value.trim().length === 0
											? "Description is required."
											: undefined,
								}}
							>
								{(field) => (
									<Field
										data-invalid={
											field.state.meta.errors.length > 0 || undefined
										}
									>
										<FieldLabel htmlFor={field.name}>Description</FieldLabel>
										<Textarea
											id={field.name}
											name={field.name}
											value={field.state.value}
											onChange={(e) => field.handleChange(e.target.value)}
											aria-invalid={field.state.meta.errors.length > 0}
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
							render={<Link href={`/elections/${electionId}`} />}
						>
							<IconCancel />
							Cancel
						</Button>
						<Button type="submit">
							<IconDeviceFloppy />
							Save changes
						</Button>
					</CardFooter>
				</Card>
			</form>
		</div>
	);
}
