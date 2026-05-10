"use client";

import { IconSend } from "@tabler/icons-react";
import { useForm } from "@tanstack/react-form";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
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
import useClubs from "@/hooks/use-clubs";

type Props = {
	onSubmit: (formData: { clubId: string; reason: string }) => void;
};

export function RequestAccessClientPage({ onSubmit }: Props) {
	const { data: clubs } = useClubs();
	const clubIdItems = useMemo(
		() =>
			(clubs ?? []).map((club) => ({ label: club.name, value: `${club.id}` })),
		[clubs],
	);

	const [submitted, setSubmitted] = useState(false);

	const form = useForm({
		defaultValues: {
			clubId: "",
			reason: "",
		},
		onSubmit: async ({ value }) => {
			await onSubmit(value);
			setSubmitted(true);
		},
	});

	if (submitted) {
		return (
			<div className="space-y-4">
				<p className="text-sm text-muted-foreground">
					Your access request has been submitted. A super admin will review and
					approve your request shortly.
				</p>
			</div>
		);
	}

	return (
		<form action={() => form.handleSubmit()}>
			<form.Field
				name="clubId"
				validators={{
					onBlur: ({ value }) => (value === "" ? "Select a club." : undefined),
				}}
			>
				{(field) => (
					<Field>
						<FieldLabel htmlFor={field.name}>Club</FieldLabel>
						<Select
							items={clubIdItems}
							value={field.state.value || null}
							onValueChange={(value) => field.handleChange(value ?? "")}
						>
							<SelectTrigger onBlur={field.handleBlur}>
								<SelectValue />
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
					</Field>
				)}
			</form.Field>
			<form.Field
				name="reason"
				validators={{
					onBlur: ({ value }) => (value === "" ? "Select a club." : undefined),
				}}
			>
				{(field) => (
					<Field className="mt-2">
						<FieldLabel htmlFor={field.name}>Reason for Access</FieldLabel>
						<Textarea
							id={field.name}
							name={field.name}
							value={field.state.value}
							onChange={(e) => field.handleChange(e.target.value)}
							placeholder="Briefly explain why you need access to manage this club..."
							onBlur={field.handleBlur}
						/>
					</Field>
				)}
			</form.Field>
			<FieldGroup className="mt-4">
				<Field orientation="horizontal">
					<Button type="submit">
						<IconSend />
						Submit request
					</Button>
				</Field>
			</FieldGroup>
		</form>
	);
}
