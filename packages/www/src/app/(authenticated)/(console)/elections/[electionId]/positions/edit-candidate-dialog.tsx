"use client";

import { IconCancel, IconDeviceFloppy } from "@tabler/icons-react";
import { useForm } from "@tanstack/react-form";
import type { ReactElement } from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import {
	Field,
	FieldError,
	FieldGroup,
	FieldLabel,
} from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

interface EditCandidateDialogProps {
	candidate: {
		firstName: string;
		lastName: string;
		manifesto: string;
	};
	positionTitle: string;
	onSubmit: (manifesto: string) => void;
	children: ReactElement;
}

export function EditCandidateDialog({
	candidate,
	positionTitle,
	onSubmit,
	children,
}: EditCandidateDialogProps) {
	const [open, setOpen] = useState(false);
	const fullName = `${candidate.firstName} ${candidate.lastName}`.trim();

	const form = useForm({
		defaultValues: { manifesto: candidate.manifesto },
		onSubmit: ({ value }) => {
			setOpen(false);
			onSubmit(value.manifesto);
		},
	});

	return (
		<Dialog
			open={open}
			onOpenChange={(next) => {
				setOpen(next);
				if (next) form.reset({ manifesto: candidate.manifesto });
			}}
		>
			<DialogTrigger render={children} />
			<DialogContent className="sm:max-w-lg">
				<form
					className="flex flex-col gap-y-4"
					action={() => form.handleSubmit()}
				>
					<DialogHeader>
						<DialogTitle>Edit candidate</DialogTitle>
						<DialogDescription>
							Update the manifesto for <strong>{fullName}</strong> running for{" "}
							<strong>{positionTitle}</strong>.
						</DialogDescription>
					</DialogHeader>
					<FieldGroup>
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
									data-invalid={field.state.meta.errors.length > 0 || undefined}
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
					<DialogFooter>
						<DialogClose render={<Button variant="outline" type="button" />}>
							<IconCancel />
							Cancel
						</DialogClose>
						<Button type="submit">
							<IconDeviceFloppy />
							Save changes
						</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	);
}
