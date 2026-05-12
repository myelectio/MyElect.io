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
import { Textarea } from "@/components/ui/textarea";
import { IconCancel } from "@tabler/icons-react";

type Props = {
	electionId: string;
	positionId: string;
	positionTitle: string;
	candidate: {
		name: string;
		email: string;
		manifesto: string;
	};
	onSubmit: (formData: { manifesto: string }) => void;
};

export function EditCandidateClientPage({
	electionId,
	positionId,
	positionTitle,
	candidate,
	onSubmit,
}: Props) {
	const form = useForm({
		defaultValues: { manifesto: candidate.manifesto },
		onSubmit: ({ value }) => onSubmit(value),
	});

	return (
		<div className="mx-auto flex w-full max-w-2xl flex-col gap-y-6">
			<div>
				<h2 className="text-3xl font-semibold tracking-tight mb-2">
					Edit Candidate
				</h2>
				<p className="text-sm text-muted-foreground">
					Update the manifesto for <strong>{candidate.name}</strong> running for{" "}
					<strong>{positionTitle}</strong>.
				</p>
			</div>

			<form
				action={(formData) => {
					form.handleSubmit(formData);
				}}
			>
				<Card>
					<CardHeader>
						<CardTitle>{candidate.name}</CardTitle>
						<CardDescription>{candidate.email}</CardDescription>
					</CardHeader>
					<CardContent>
						<FieldGroup>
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
						<Button type="submit">Save Changes</Button>
					</CardFooter>
				</Card>
			</form>
		</div>
	);
}
