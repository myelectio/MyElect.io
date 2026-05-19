"use client";

import type { Club } from "@myelect.io/client";
import { IconCalendar, IconCancel, IconCheck } from "@tabler/icons-react";
import { useForm } from "@tanstack/react-form";
import { format } from "date-fns";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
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
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";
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
	defaultClubId?: string | null;
	onSubmit: (formData: {
		title: string;
		description: string;
		clubId: number;
		startedAt?: string;
		endedAt?: string;
	}) => void;
};

export default function NewElectionClientPage({
	clubs,
	defaultClubId = null,
	onSubmit,
}: Props) {
	const clubIdItems = useMemo(
		() =>
			(clubs ?? []).map((club) => ({ label: club.name, value: `${club.id}` })),
		[clubs],
	);
	const initialClubId =
		defaultClubId && clubIdItems.some((c) => c.value === defaultClubId)
			? defaultClubId
			: "";

	const form = useForm({
		defaultValues: {
			title: "",
			description: "",
			clubId: initialClubId,
			startedAt: "",
			endedAt: "",
		},
		onSubmit: ({ value }) =>
			onSubmit({
				title: value.title,
				description: value.description,
				clubId: parseInt(value.clubId, 10),
				...(value.startedAt ? { startedAt: value.startedAt } : {}),
				...(value.endedAt ? { endedAt: value.endedAt } : {}),
			}),
	});

	return (
		<form
			onSubmit={(e) => {
				e.preventDefault();
				e.stopPropagation();
				form.handleSubmit();
			}}
		>
			<Card>
				<CardHeader>
					<CardTitle>Election details</CardTitle>
					<CardDescription>
						The club, name, description, and schedule for this election.
					</CardDescription>
				</CardHeader>
				<CardContent>
					<FieldGroup>
						<form.Field
							name="clubId"
							validators={{
								onChange: ({ value }) =>
									value.trim().length === 0 ? "Club is required." : undefined,
							}}
						>
							{(field) => (
								<Field
									data-invalid={field.state.meta.errors.length > 0 || undefined}
								>
									<FieldLabel htmlFor={field.name}>Club</FieldLabel>
									<Select
										items={clubIdItems}
										value={field.state.value || null}
										onValueChange={(value) => field.handleChange(value ?? "")}
									>
										<SelectTrigger>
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
										errors={field.state.meta.errors.map((error) =>
											typeof error === "string" ? { message: error } : error,
										)}
									/>
								</Field>
							)}
						</form.Field>

						<form.Field
							name="title"
							validators={{
								onChange: ({ value }) =>
									value.trim().length === 0
										? "Election name is required."
										: undefined,
							}}
						>
							{(field) => (
								<Field
									data-invalid={field.state.meta.errors.length > 0 || undefined}
								>
									<FieldLabel htmlFor={field.name}>Election name</FieldLabel>
									<Input
										id={field.name}
										name={field.name}
										placeholder="e.g. 2026 Executive Election"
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
									data-invalid={field.state.meta.errors.length > 0 || undefined}
								>
									<FieldLabel htmlFor={field.name}>Description</FieldLabel>
									<Textarea
										id={field.name}
										name={field.name}
										placeholder="What is this election about?"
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

						<form.Field name="startedAt">
							{(field) => (
								<DateTimeField
									label="Start"
									value={field.state.value}
									onChange={field.handleChange}
								/>
							)}
						</form.Field>

						<form.Field
							name="endedAt"
							validators={{
								onChangeListenTo: ["startedAt"],
								onChange: ({ value, fieldApi }) => {
									if (!value) return undefined;
									const start = fieldApi.form.getFieldValue("startedAt");
									if (!start) return undefined;
									return new Date(value) <= new Date(start)
										? "End must be after start."
										: undefined;
								},
							}}
						>
							{(field) => (
								<DateTimeField
									label="End"
									value={field.state.value}
									onChange={field.handleChange}
									errors={field.state.meta.errors.map((error) =>
										typeof error === "string" ? { message: error } : error,
									)}
								/>
							)}
						</form.Field>
					</FieldGroup>
				</CardContent>
				<CardFooter className="justify-end gap-2">
					<Button
						variant="outline"
						type="button"
						nativeButton={false}
						render={<Link href="/elections" />}
					>
						<IconCancel />
						Cancel
					</Button>
					<Button type="submit">
						<IconCheck />
						Create election
					</Button>
				</CardFooter>
			</Card>
		</form>
	);
}

function DateTimeField({
	label,
	value,
	onChange,
	errors,
}: {
	label: string;
	value: string;
	onChange: (next: string) => void;
	errors?: ({ message: string } | undefined)[];
}) {
	const [open, setOpen] = useState(false);
	const current = value ? new Date(value) : undefined;
	const timeValue = current ? format(current, "HH:mm") : "";
	const hasErrors = !!errors?.some(Boolean);

	const setDate = (date: Date | undefined) => {
		if (!date) {
			onChange("");
			return;
		}
		const base = current ?? new Date();
		const next = new Date(date);
		next.setHours(base.getHours(), base.getMinutes(), 0, 0);
		onChange(next.toISOString());
	};

	const setTime = (time: string) => {
		const parts = time.split(":");
		const h = parseInt(parts[0] ?? "", 10);
		const m = parseInt(parts[1] ?? "", 10);
		if (!Number.isFinite(h) || !Number.isFinite(m)) return;
		const next = current ? new Date(current) : new Date();
		next.setHours(h, m, 0, 0);
		onChange(next.toISOString());
	};

	return (
		<Field data-invalid={hasErrors || undefined}>
			<FieldLabel>{label}</FieldLabel>
			<FieldGroup className="flex-row gap-2">
				<Popover open={open} onOpenChange={setOpen}>
					<PopoverTrigger
						render={
							<Button
								variant="outline"
								type="button"
								className="flex-1 justify-start font-normal"
							>
								<IconCalendar />
								{current ? format(current, "PPP") : `Pick a date`}
							</Button>
						}
					/>
					<PopoverContent className="w-auto overflow-hidden p-0" align="start">
						<Calendar
							mode="single"
							fixedWeeks
							selected={current}
							defaultMonth={current ?? new Date()}
							onSelect={(date) => {
								setDate(date);
								setOpen(false);
							}}
						/>
					</PopoverContent>
				</Popover>
				<Input
					type="time"
					step={60}
					value={timeValue}
					onChange={(e) => setTime(e.target.value)}
					className="w-32"
				/>
			</FieldGroup>
			{hasErrors && errors && (
				<FieldError
					errors={errors.filter((e): e is { message: string } => !!e)}
				/>
			)}
		</Field>
	);
}
