"use client";

import { IconCalendar, IconCancel, IconClockShare } from "@tabler/icons-react";
import { useForm } from "@tanstack/react-form";
import { format } from "date-fns";
import type { ReactElement } from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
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
import { Input } from "@/components/ui/input";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";

type ElectionScheduleDialogProps = {
	electionTitle: string;
	confirmLabel?: string;
	onSubmit: (formData: { startedAt: string; endedAt: string }) => void;
	children: ReactElement;
};

export function ElectionScheduleDialog({
	electionTitle,
	onSubmit,
	children,
}: ElectionScheduleDialogProps) {
	const [open, setOpen] = useState(false);

	const form = useForm({
		defaultValues: {
			startedAt: "",
			endedAt: "",
		},
		onSubmit: ({ value }) => {
			setOpen(false);
			onSubmit(value);
		},
	});

	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogTrigger render={children} />
			<DialogContent className="sm:max-w-sm" showCloseButton={false}>
				<form
					className="flex flex-col gap-y-4"
					action={() => {
						console.log("submit");
						return form.handleSubmit();
					}}
				>
					<DialogHeader>
						<DialogTitle>Schedule election</DialogTitle>
						<DialogDescription>
							Pick start and end date and time for{" "}
							<strong>{electionTitle}</strong>
						</DialogDescription>
					</DialogHeader>
					<FieldGroup>
						<form.Field
							name="startedAt"
							listeners={{
								onChange: ({ value }) => {
									const startedAt = new Date(value);
									const endedAt = new Date(form.getFieldValue("endedAt"));
									if (endedAt >= startedAt) return;
									endedAt.setTime(startedAt.getTime() + 1000 * 60 * 60);
									form.setFieldValue("endedAt", endedAt.toISOString());
								},
							}}
						>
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
					<DialogFooter>
						<DialogClose render={<Button variant="outline" />}>
							<IconCancel />
							Cancel
						</DialogClose>
						<Button type="submit">
							<IconClockShare />
							Schedule election
						</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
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
