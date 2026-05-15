"use client";

import { IconCancel, IconDeviceFloppy } from "@tabler/icons-react";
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

type Props = {
	clubId: string;
	defaultValues: {
		name: string;
		shortName: string;
	};
	onSubmit: (formData: { name: string; shortName: string }) => void;
};

export function EditClubClientPage({ clubId, defaultValues, onSubmit }: Props) {
	const form = useForm({
		defaultValues,
		onSubmit: ({ value }) =>
			onSubmit({ name: value.name, shortName: value.shortName }),
	});

	return (
		<div className="mx-auto flex w-full max-w-2xl flex-col gap-y-6">
			<div>
				<h2 className="text-3xl font-semibold tracking-tight mb-2">
					Edit Club
				</h2>
				<p className="text-sm text-muted-foreground">
					Update the club's name and short name.
				</p>
			</div>

			<form action={() => form.handleSubmit()}>
				<Card>
					<CardHeader>
						<CardTitle>Club details</CardTitle>
						<CardDescription>
							The full name is displayed on club pages. The short name is used
							in compact contexts.
						</CardDescription>
					</CardHeader>
					<CardContent>
						<FieldGroup>
							<form.Field
								name="name"
								validators={{
									onChange: ({ value }) =>
										value.trim().length === 0
											? "Full name is required."
											: undefined,
								}}
							>
								{(field) => (
									<Field
										data-invalid={
											field.state.meta.errors.length > 0 || undefined
										}
									>
										<FieldLabel htmlFor={field.name}>Full name</FieldLabel>
										<Input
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

							<form.Field
								name="shortName"
								validators={{
									onChange: ({ value }) =>
										value.trim().length === 0
											? "Short name is required."
											: undefined,
								}}
							>
								{(field) => (
									<Field
										data-invalid={
											field.state.meta.errors.length > 0 || undefined
										}
									>
										<FieldLabel htmlFor={field.name}>Short name</FieldLabel>
										<Input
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
							render={<Link href={`/clubs/${clubId}`} />}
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
