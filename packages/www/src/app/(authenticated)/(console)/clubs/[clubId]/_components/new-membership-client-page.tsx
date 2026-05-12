"use client";

import { IconCancel, IconPlus } from "@tabler/icons-react";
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
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

type UserOption = { id: number; name: string; email: string };

type Props = {
	clubId: string;
	clubName: string;
	membershipRole: "ADMIN" | "MEMBER";
	users: UserOption[];
	onSubmit: (formData: { userId: number }) => void;
};

export function NewClubMembershipClientPage({
	clubId,
	clubName,
	membershipRole,
	users,
	onSubmit,
}: Props) {
	const roleLabel = membershipRole === "ADMIN" ? "Admin" : "Member";

	const form = useForm({
		defaultValues: { userId: "" },
		onSubmit: ({ value }) => {
			const userId = parseInt(value.userId, 10);
			if (!Number.isFinite(userId)) return;
			onSubmit({ userId });
		},
	});

	const userItems = users.map((u) => ({
		label: `${u.name} (${u.email})`,
		value: `${u.id}`,
	}));

	return (
		<div className="mx-auto flex w-full max-w-2xl flex-col gap-y-6">
			<div>
				<h2 className="text-3xl font-semibold tracking-tight mb-2">
					Add {roleLabel}
				</h2>
				<p className="text-sm text-muted-foreground">
					Add a new {roleLabel.toLowerCase()} to <strong>{clubName}</strong>.
				</p>
			</div>

			<form
				action={(formData) => {
					form.handleSubmit(formData);
				}}
			>
				<Card>
					<CardHeader>
						<CardTitle>{roleLabel} Details</CardTitle>
						<CardDescription>
							{users.length === 0
								? `All users are already part of this club.`
								: `Pick a user to be added as ${roleLabel.toLowerCase()}.`}
						</CardDescription>
					</CardHeader>
					<CardContent>
						<FieldGroup>
							<form.Field name="userId">
								{(field) => (
									<Field>
										<FieldLabel htmlFor={field.name}>User</FieldLabel>
										<Select
											items={userItems}
											value={field.state.value || null}
											onValueChange={(value) => field.handleChange(value ?? "")}
											disabled={users.length === 0}
										>
											<SelectTrigger>
												<SelectValue placeholder="Select a user" />
											</SelectTrigger>
											<SelectContent>
												<SelectGroup>
													{userItems.map((item) => (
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
						<Button type="submit" disabled={users.length === 0}>
							<IconPlus />
							Add {roleLabel.toLowerCase()}
						</Button>
					</CardFooter>
				</Card>
			</form>
		</div>
	);
}
