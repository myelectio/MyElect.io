"use client";

import { useForm } from "@tanstack/react-form";
import { useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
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
import useClubs from "@/hooks/use-clubs";

type Props = {
	defaultClubId?: string | null;
	onSubmit: (formData: {
		title: string;
		description: string;
		clubId: number;
	}) => void;
};

export default function NewElectionClientPage({
	defaultClubId = null,
	onSubmit,
}: Props) {
	const form = useForm({
		defaultValues: {
			title: "",
			description: "",
			clubId: defaultClubId ?? "",
		},
		onSubmit: ({ value }) =>
			onSubmit({
				...value,
				clubId: parseInt(value.clubId, 10),
			}),
	});
	const { data: clubs } = useClubs();
	const clubIdItems = useMemo(
		() =>
			(clubs ?? []).map((club) => ({ label: club.name, value: `${club.id}` })),
		[clubs],
	);

	return (
		<form action={() => form.handleSubmit()}>
			<form.Field name="clubId">
				{(field) => (
					<Field>
						<FieldLabel htmlFor={field.name}>Club</FieldLabel>
						<Select
							items={clubIdItems}
							value={field.state.value || null}
							onValueChange={(value) => field.handleChange(value ?? "")}
						>
							<SelectTrigger>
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

			<form.Field name="title">
				{(field) => (
					<Field>
						<FieldLabel htmlFor={field.name}>Election Name</FieldLabel>
						<Input
							id={field.name}
							name={field.name}
							placeholder="e.g. 2026 Executive Election"
							value={field.state.value}
							onChange={(e) => field.handleChange(e.target.value)}
						/>
					</Field>
				)}
			</form.Field>

			<form.Field name="description">
				{(field) => (
					<Field className="mt-2">
						<FieldLabel htmlFor={field.name}>Election Description</FieldLabel>
						<Textarea
							id={field.name}
							name={field.name}
							value={field.state.value}
							onChange={(e) => field.handleChange(e.target.value)}
						/>
					</Field>
				)}
			</form.Field>

			{/* <Field className="py-2">
				<FieldLabel htmlFor="club">Club Name</FieldLabel>
				<Input
					id="club"
					name="club"
					value={club}
					onChange={(e) => setClub(e.target.value)}
					placeholder="e.g. Monash Computing Association"
				/>
			</Field>

			<Field className="py-2">
				<FieldLabel htmlFor="method">Election Method</FieldLabel>
				<Select
					items={items}
					value={method}
					onValueChange={(value) => setMethod(value ?? "")}
				>
					{" "}
					<SelectTrigger>
						<SelectValue placeholder="Select the method for this election" />
					</SelectTrigger>
					<SelectContent>
						<SelectGroup>
							{items.map((item) => (
								<SelectItem key={item.value} value={item.value}>
									{item.label}
								</SelectItem>
							))}
						</SelectGroup>
					</SelectContent>
				</Select>
			</Field> */}

			{/* <FieldGroup className="flex-row py-2">
				<Field>
					<FieldLabel htmlFor="start-date">
						Election Start Date and Time
					</FieldLabel>
					<Popover open={startDateOpen} onOpenChange={setStartDateOpen}>
						<PopoverTrigger
							render={
								<Button
									variant="outline"
									id="start-date"
									className="w-32 justify-between font-normal"
								>
									{startDate
										? format(startDate, "PPPP", { locale: enAU })
										: "Select date"}
									<ChevronDownIcon data-icon="inline-end" />
								</Button>
							}
						/>
						<PopoverContent
							className="w-auto overflow-hidden p-0"
							align="start"
						>
							<Calendar
								mode="single"
								selected={startDate}
								captionLayout="dropdown"
								defaultMonth={startDate ?? new Date()}
								onSelect={(date) => {
									setStartDate(date);
									setStartDateOpen(false);
								}}
							/>
						</PopoverContent>
					</Popover>
				</Field>
				<Field className="w-32">
					<FieldLabel htmlFor="start-time">Time</FieldLabel>
					<Input
						type="time"
						id="start-time"
						step="1"
						value={startTime}
						onChange={(e) => setStartTime(e.target.value)}
						className="appearance-none bg-background [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
					/>
				</Field>
			</FieldGroup>

			<FieldGroup className="flex-row py-2">
				<Field>
					<FieldLabel htmlFor="end-date">Election End Date and Time</FieldLabel>
					<Popover open={endDateOpen} onOpenChange={setEndDateOpen}>
						<PopoverTrigger
							render={
								<Button
									variant="outline"
									id="end-date"
									className="w-32 justify-between font-normal"
								>
									{endDate
										? format(endDate, "PPPP", { locale: enAU })
										: "Select date"}
									<ChevronDownIcon data-icon="inline-end" />
								</Button>
							}
						/>
						<PopoverContent
							className="w-auto overflow-hidden p-0"
							align="start"
						>
							<Calendar
								mode="single"
								selected={endDate}
								captionLayout="dropdown"
								defaultMonth={endDate ?? new Date()}
								onSelect={(date) => {
									setEndDate(date);
									setEndDateOpen(false);
								}}
							/>
						</PopoverContent>
					</Popover>
				</Field>
				<Field className="w-32">
					<FieldLabel htmlFor="end-time">Time</FieldLabel>
					<Input
						type="time"
						id="end-time"
						step="1"
						value={endTime}
						onChange={(e) => setEndTime(e.target.value)}
						className="appearance-none bg-background [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
					/>
				</Field>
			</FieldGroup> */}

			<FieldGroup>
				<Field orientation="horizontal">
					<Button type="submit">Create election</Button>
				</Field>
			</FieldGroup>
		</form>
	);
}
