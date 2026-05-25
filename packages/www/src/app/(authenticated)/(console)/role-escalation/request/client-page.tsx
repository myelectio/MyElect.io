"use client";

import type { Club } from "@myelect.io/client";
import { IconCancel, IconSend } from "@tabler/icons-react";
import { useForm } from "@tanstack/react-form";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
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

type Props = {
	clubs: Club[];
	onSubmit: (formData: {
		clubId: string;
		reason: string;
	}) => Promise<{ error: string } | undefined>;
};

export function RequestAccessClientPage({ clubs, onSubmit }: Props) {
	const clubIdItems = useMemo(
		() => clubs.map((club) => ({ label: club.name, value: `${club.id}` })),
		[clubs],
	);
	const [serverError, setServerError] = useState<string | null>(null);

	const form = useForm({
		defaultValues: { clubId: "", reason: "" },
		onSubmit: async ({ value }) => {
			setServerError(null);
			const result = await onSubmit(value);
			if (result?.error) setServerError(result.error);
		},
	});

	return (
		<form action={() => form.handleSubmit()}>
			<form.Field
				name="clubId"
				validators={{
					onSubmit: ({ value }) =>
						value === "" ? "Select a club." : undefined,
				}}
			>
				{(field) => (
					<Field data-invalid={field.state.meta.errors.length > 0 || undefined}>
						<FieldLabel htmlFor={field.name}>Club</FieldLabel>
						<Select
							items={clubIdItems}
							value={field.state.value || null}
							onValueChange={(value) => field.handleChange(value ?? "")}
						>
							<SelectTrigger onBlur={field.handleBlur}>
								<SelectValue placeholder="Select a club" />
							</SelectTrigger>
							<SelectContent>
								<SelectGroup>
									{clubIdItems.map((item) => (
										<SelectItem key={item.value} value={item.value}>
											{item.label}
										</SelectItem>
									))}
								</SelectGroup>
							</SelectContent>
						</Select>
						<FieldError
							errors={field.state.meta.errors.map((e) =>
								typeof e === "string" ? { message: e } : e,
							)}
						/>
					</Field>
				)}
			</form.Field>

			<form.Field
				name="reason"
				validators={{
					onSubmit: ({ value }) =>
						value.trim() === "" ? "Reason is required." : undefined,
				}}
			>
				{(field) => (
					<Field
						className="mt-4"
						data-invalid={field.state.meta.errors.length > 0 || undefined}
					>
						<FieldLabel htmlFor={field.name}>Reason for Access</FieldLabel>
						<Textarea
							id={field.name}
							name={field.name}
							value={field.state.value}
							onChange={(e) => field.handleChange(e.target.value)}
							placeholder="Briefly explain why you need access to manage this club..."
							onBlur={field.handleBlur}
						/>
						<FieldError
							errors={field.state.meta.errors.map((e) =>
								typeof e === "string" ? { message: e } : e,
							)}
						/>
					</Field>
				)}
			</form.Field>

			{serverError && (
				<p className="mt-3 text-sm text-destructive">{serverError}</p>
			)}

			<FieldGroup className="mt-4">
				<Field orientation="horizontal" className="gap-2">
					<Button
						variant="outline"
						type="button"
						nativeButton={false}
						render={<Link href="/role-escalation" />}
					>
						<IconCancel />
						Cancel
					</Button>
					<Button type="submit">
						<IconSend />
						Submit request
					</Button>
				</Field>
			</FieldGroup>
		</form>
	);
}
