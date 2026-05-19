"use client";

import type { Club } from "@myelect.io/client";
import { IconSend } from "@tabler/icons-react";
import { useForm } from "@tanstack/react-form";
import { useMemo } from "react";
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

type Props = {
	clubs: Club[];
	onSubmit: (formData: { clubId: string; reason: string }) => void;
};

export function RequestAccessClientPage({ clubs, onSubmit }: Props) {
	const clubIdItems = useMemo(
		() => clubs.map((club) => ({ label: club.name, value: `${club.id}` })),
		[clubs],
	);

	const form = useForm({
		defaultValues: {
			clubId: "",
			reason: "",
		},
		onSubmit: ({ value }) => onSubmit(value),
	});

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
