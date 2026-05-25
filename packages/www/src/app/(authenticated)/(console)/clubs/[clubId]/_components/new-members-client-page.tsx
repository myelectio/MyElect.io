"use client";

import { IconCancel, IconPlus } from "@tabler/icons-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

type UserOption = { id: number; name: string; email: string };

type Props = {
	clubId: string;
	clubName: string;
	users: UserOption[];
	onSubmit: (formData: { userIds: number[] }) => void;
};

export function NewClubMembersClientPage({
	clubId,
	clubName,
	users,
	onSubmit,
}: Props) {
	const [query, setQuery] = useState("");
	const [selected, setSelected] = useState<Set<number>>(new Set());

	const filtered = useMemo(() => {
		const q = query.trim().toLowerCase();
		const matches = q
			? users.filter(
					(u) =>
						u.name.toLowerCase().includes(q) ||
						u.email.toLowerCase().includes(q),
				)
			: users;
		return [...matches].sort(
			(a, b) => Number(selected.has(b.id)) - Number(selected.has(a.id)),
		);
	}, [users, query, selected]);

	const toggle = (id: number) =>
		setSelected((prev) => {
			const next = new Set(prev);
			if (next.has(id)) next.delete(id);
			else next.add(id);
			return next;
		});

	const allFilteredSelected =
		filtered.length > 0 && filtered.every((u) => selected.has(u.id));

	const toggleAllFiltered = () =>
		setSelected((prev) => {
			const next = new Set(prev);
			if (allFilteredSelected) {
				for (const u of filtered) next.delete(u.id);
			} else {
				for (const u of filtered) next.add(u.id);
			}
			return next;
		});

	const handleAction = () => {
		if (selected.size === 0) return;
		onSubmit({ userIds: Array.from(selected) });
	};

	const hasUsers = users.length > 0;

	return (
		<div className="mx-auto flex w-full max-w-2xl flex-col gap-y-6">
			<div>
				<h1 className="text-3xl font-semibold tracking-tight mb-2">
					Add Members
				</h1>
				<p className="text-sm text-muted-foreground">
					Add new members to <strong>{clubName}</strong>. Select one or more
					users.
				</p>
			</div>

			<form action={handleAction}>
				<Card>
					<CardHeader>
						<CardTitle>Member Details</CardTitle>
						<CardDescription>
							{!hasUsers
								? "All users are already part of this club."
								: "Pick one or more users to add as members."}
						</CardDescription>
					</CardHeader>
					<CardContent>
						<FieldGroup>
							<Field>
								<FieldLabel htmlFor="member-search">Search</FieldLabel>
								<Input
									id="member-search"
									type="search"
									placeholder="Filter by name or email"
									value={query}
									onChange={(e) => setQuery(e.target.value)}
									disabled={!hasUsers}
								/>
							</Field>
							<Field>
								<div className="flex items-center justify-between">
									<FieldLabel>Users</FieldLabel>
									{filtered.length > 0 && (
										<Button
											type="button"
											variant="ghost"
											size="sm"
											onClick={toggleAllFiltered}
										>
											{allFilteredSelected ? "Clear all" : "Select all"}
										</Button>
									)}
								</div>
								<div className="max-h-80 overflow-y-auto rounded-md border">
									{filtered.length === 0 ? (
										<p className="px-3 py-6 text-center text-sm text-muted-foreground">
											{hasUsers ? "No users match." : "No users available."}
										</p>
									) : (
										<ul className="divide-y">
											{filtered.map((u) => {
												const id = `member-checkbox-${u.id}`;
												return (
													<li key={u.id}>
														<label
															htmlFor={id}
															className="flex items-center gap-3 px-3 py-2 hover:bg-muted/50 cursor-pointer"
														>
															<Checkbox
																id={id}
																checked={selected.has(u.id)}
																onCheckedChange={() => toggle(u.id)}
															/>
															<div className="flex-1 min-w-0">
																<p className="text-sm font-medium">{u.name}</p>
																<p className="text-xs text-muted-foreground truncate">
																	{u.email}
																</p>
															</div>
														</label>
													</li>
												);
											})}
										</ul>
									)}
								</div>
								<p className="text-xs text-muted-foreground">
									{selected.size} selected
								</p>
							</Field>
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
						<Button type="submit" disabled={selected.size === 0}>
							<IconPlus />
							Add {selected.size > 0 ? `${selected.size} ` : ""}member
							{selected.size === 1 ? "" : "s"}
						</Button>
					</CardFooter>
				</Card>
			</form>
		</div>
	);
}
