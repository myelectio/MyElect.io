"use client";

import type { Club } from "@myelect.io/client";
import { IconCancel, IconCheck } from "@tabler/icons-react";
import { useForm } from "@tanstack/react-form";
import Link from "next/link";
import { useMemo } from "react";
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
	defaultClubId?: string;
	onSubmit: (formData: {
		title: string;
		description: string;
		clubId: Club["id"];
		startedAt?: string;
		endedAt?: string;
	}) => void;
};

export default function NewElectionClientPage({
	clubs,
	defaultClubId,
	onSubmit,
}: Props) {
	const clubIdItems = useMemo(
		() => clubs.map((club) => ({ label: club.name, value: club.id })),
		[clubs],
	);
	const initialClubId =
		clubs.find((club) => `${club.id}` === defaultClubId)?.id ?? null;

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
				clubId: value.clubId as NonNullable<typeof initialClubId>,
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
								onChange: ({ value }) => {
									if (value === undefined) return "Club is required.";
									return undefined;
								},
							}}
						>
							{(field) => (
								<Field data-invalid={!field.state.meta.isValid}>
									<FieldLabel htmlFor={field.name}>Club</FieldLabel>
									<Select
										id={field.name}
										name={field.name}
										items={clubIdItems}
										value={field.state.value}
										onValueChange={(value) => field.handleChange(value)}
										aria-invalid={!field.state.meta.isValid}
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
										errors={field.state.meta.errors.map((error) => ({
											...(error && { message: error }),
										}))}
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
								<Field data-invalid={!field.state.meta.isValid}>
									<FieldLabel htmlFor={field.name}>Election name</FieldLabel>
									<Input
										id={field.name}
										name={field.name}
										value={field.state.value}
										onChange={(e) => field.handleChange(e.target.value)}
										placeholder="e.g. 2026 Executive Election"
										aria-invalid={!field.state.meta.isValid}
									/>
									<FieldError
										errors={field.state.meta.errors.map((error) => ({
											...(error && { message: error }),
										}))}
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
										value={field.state.value}
										onChange={(e) => field.handleChange(e.target.value)}
										placeholder="What is this election about?"
										aria-invalid={!field.state.meta.isValid}
									/>
									<FieldError
										errors={field.state.meta.errors.map((error) => ({
											...(error && { message: error }),
										}))}
									/>
								</Field>
							)}
						</form.Field>

						{/* <form.Field name="startedAt">
							{(field) => {
								const today = new Date();
								const yesterday = new Date(
									today.getTime() - 1000 * 60 * 60 * 24,
								);

								return (
									<DateTimeField
										label="Start"
										value={field.state.value}
										onChange={field.handleChange}
										disabled={[{ from: new Date(0), to: yesterday }]}
									/>
								);
							}}
						</form.Field>

						<form.Subscribe selector={(state) => state.values.startedAt}>
							{(startedAtString) => (
								<form.Field
									name="endedAt"
									validators={{
										onChangeListenTo: ["startedAt"],
										onChange: ({ value, fieldApi }) => {
											if (!value) return undefined;
											const start = fieldApi.form.getFieldValue("startedAt");
											if (!start) return undefined;
											if (new Date(value) <= new Date(start))
												return "End must be after start.";
											return undefined;
										},
									}}
								>
									{(field) => {
										const startedAt = startedAtString.length
											? new Date(startedAtString)
											: undefined;
										const beforeStartedAt = startedAt
											? new Date(startedAt.getTime() - 1000 * 60 * 60 * 24)
											: undefined;

										const today = new Date();
										const yesterday = new Date(
											today.getTime() - 1000 * 60 * 60 * 24,
										);
										return (
											<DateTimeField
												label="End"
												value={field.state.value}
												onChange={field.handleChange}
												disabled={[
													{
														from: new Date(0),
														to: beforeStartedAt ?? yesterday,
													},
												]}
												errors={field.state.meta.errors.map((error) => ({
													...(error && { message: error }),
												}))}
											/>
										);
									}}
								</form.Field>
							)}
						</form.Subscribe> */}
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

// function DateTimeField({
// 	label,
// 	value,
// 	onChange,
// 	disabled,
// 	errors,
// }: {
// 	label: string;
// 	value: string;
// 	onChange: (next: string) => void;
// } & Pick<ComponentProps<typeof Calendar>, "disabled"> &
// 	Pick<ComponentProps<typeof FieldError>, "errors">) {
// 	const [open, setOpen] = useState(false);
// 	const current = value ? new Date(value) : undefined;
// 	const timeValue = current ? format(current, "HH:mm") : "";
// 	const hasErrors = !!errors?.some((error) => error?.message);

// 	const setDate = (date: Date | undefined) => {
// 		if (!date) {
// 			onChange("");
// 			return;
// 		}
// 		const base = current ?? new Date();
// 		const next = new Date(date);
// 		next.setHours(base.getHours(), base.getMinutes(), 0, 0);
// 		onChange(next.toISOString());
// 	};

// 	const setTime = (time: string) => {
// 		const parts = time.split(":");
// 		const h = parseInt(parts[0] ?? "", 10);
// 		const m = parseInt(parts[1] ?? "", 10);
// 		if (!Number.isFinite(h) || !Number.isFinite(m)) return;
// 		const next = current ? new Date(current) : new Date();
// 		next.setHours(h, m, 0, 0);
// 		onChange(next.toISOString());
// 	};

// 	return (
// 		<FieldSet>
// 			<FieldLegend variant="label">{label}</FieldLegend>
// 			<FieldGroup className="flex-row gap-2">
// 				<Field data-invalid={hasErrors || undefined}>
// 					<Popover open={open} onOpenChange={setOpen}>
// 						<PopoverTrigger
// 							render={
// 								<Button
// 									variant="outline"
// 									type="button"
// 									className="flex-1 justify-start font-normal"
// 								/>
// 							}
// 						>
// 							<IconCalendar />
// 							{current ? format(current, "PPP") : `Pick a date`}
// 						</PopoverTrigger>
// 						<PopoverContent
// 							className="w-auto overflow-hidden p-0"
// 							align="start"
// 						>
// 							<Calendar
// 								mode="single"
// 								required
// 								fixedWeeks
// 								selected={current}
// 								{...(disabled && { disabled })}
// 								onSelect={(date) => {
// 									setOpen(false);
// 									setDate(date);
// 								}}
// 							/>
// 						</PopoverContent>
// 					</Popover>
// 				</Field>
// 				<Field className="w-32">
// 					<Input
// 						type="time"
// 						step={60}
// 						value={timeValue}
// 						onChange={(e) => setTime(e.target.value)}
// 					/>
// 				</Field>
// 			</FieldGroup>
// 			<FieldError {...(errors && { errors })} />
// 		</FieldSet>
// 	);
// }
