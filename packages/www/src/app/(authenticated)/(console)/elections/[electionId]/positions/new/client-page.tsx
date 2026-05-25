"use client";

import { IconArrowLeft, IconCancel, IconPlus } from "@tabler/icons-react";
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
	FieldDescription,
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

type Props = {
	electionId: string;
	electionTitle: string;
	onSubmit: (values: {
		title: string;
		method: "PREFERENTIAL" | "PLURALITY";
		winnersCount: number;
	}) => void;
};

export function NewPositionClientPage({
	electionId,
	electionTitle,
	onSubmit,
}: Props) {
	const form = useForm({
		defaultValues: {
			title: "",
			method: "PLURALITY" as "PREFERENTIAL" | "PLURALITY",
			winnersCount: "1",
		},
		onSubmit: ({ value }) =>
			onSubmit({
				title: value.title,
				method: value.method,
				winnersCount: parseInt(value.winnersCount, 10) || 1,
			}),
	});

	return (
		<div className="flex flex-col gap-y-8">
			<div>
				<Button
					variant="ghost"
					nativeButton={false}
					render={<Link href={`/elections/${electionId}/positions`} />}
				>
					<IconArrowLeft /> Back
				</Button>
			</div>
			<div>
				<h1 className="text-3xl font-semibold tracking-tight mb-2">
					New position
				</h1>
				<p className="text-sm text-muted-foreground">
					Add a new position for <strong>{electionTitle}</strong>.
				</p>
			</div>

			<form
				action={(formData) => {
					form.handleSubmit(formData);
				}}
			>
				<Card>
					<CardHeader>
						<CardTitle>Position details</CardTitle>
						<CardDescription>
							Set the position name, voting method, and number of winners.
						</CardDescription>
					</CardHeader>
					<CardContent>
						<FieldGroup>
							<form.Field name="title">
								{(field) => (
									<Field>
										<FieldLabel htmlFor={field.name}>Position name</FieldLabel>
										<Input
											id={field.name}
											name={field.name}
											placeholder="e.g. President"
											value={field.state.value}
											onChange={(e) => field.handleChange(e.target.value)}
											required
										/>
									</Field>
								)}
							</form.Field>
							<form.Field name="method">
								{(field) => (
									<Field>
										<FieldLabel htmlFor={field.name}>Voting method</FieldLabel>
										<Select
											value={field.state.value}
											items={[
												{ value: "PLURALITY", label: "Plurality" },
												{ value: "PREFERENTIAL", label: "Preferential" },
											]}
											onValueChange={(value) =>
												field.handleChange(
													(value ?? "PLURALITY") as
														| "PREFERENTIAL"
														| "PLURALITY",
												)
											}
										>
											<SelectTrigger>
												<SelectValue />
											</SelectTrigger>
											<SelectContent>
												<SelectGroup>
													<SelectItem value="PLURALITY">Plurality</SelectItem>
													<SelectItem value="PREFERENTIAL">
														Preferential
													</SelectItem>
												</SelectGroup>
											</SelectContent>
										</Select>
									</Field>
								)}
							</form.Field>
							<form.Field name="winnersCount">
								{(field) => (
									<Field>
										<FieldLabel htmlFor={field.name}>
											Number of winners
										</FieldLabel>
										<Input
											id={field.name}
											name={field.name}
											type="number"
											min="1"
											value={field.state.value}
											onChange={(e) => field.handleChange(e.target.value)}
										/>
										<FieldDescription>
											How many candidates can win this position.
										</FieldDescription>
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
							render={<Link href={`/elections/${electionId}/positions`} />}
						>
							<IconCancel />
							Cancel
						</Button>
						<Button type="submit">
							<IconPlus />
							Add position
						</Button>
					</CardFooter>
				</Card>
			</form>
		</div>
	);
}
