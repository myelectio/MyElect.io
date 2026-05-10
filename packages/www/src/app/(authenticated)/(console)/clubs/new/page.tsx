"use client";

import {
	IconCancel,
	IconPlus,
	IconTrash,
	IconUserPlus,
} from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { type ChangeEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function CreateNewClubPage() {
	const router = useRouter();
	const [form, setForm] = useState({
		fullName: "",
		shortName: "",
		description: "",
		clubEmail: "",
	});
	const [adminEmails, setAdminEmails] = useState([
		{ id: crypto.randomUUID(), value: "" },
	]);

	const handleChange =
		(field: string) => (e: ChangeEvent<HTMLInputElement>) => {
			setForm((prev) => ({ ...prev, [field]: e.target.value }));
		};

	const handleAdminEmailChange = (id: string, value: string) => {
		setAdminEmails((prev) =>
			prev.map((e) => (e.id === id ? { ...e, value } : e)),
		);
	};

	const addAdminEmail = () => {
		setAdminEmails((prev) => [...prev, { id: crypto.randomUUID(), value: "" }]);
	};

	const removeAdminEmail = (id: string) => {
		setAdminEmails((prev) => prev.filter((e) => e.id !== id));
	};

	const handleSubmit = () => {
		// TODO: save to backend
		console.log("New club:", { ...form, adminEmails });
		router.push("/clubs");
	};

	return (
		<div className="flex flex-col gap-y-8">
			<div>
				<h2 className="text-3xl font-semibold track-tight mb-2">New Club</h2>
				<p className="text-sm text-muted-foreground">
					Add a new club into this platform.
				</p>
			</div>

			<div className="flex flex-col gap-y-4">
				<Field>
					<FieldLabel htmlFor="full-name">Club Full Name</FieldLabel>
					<Input
						id="full-name"
						placeholder="e.g. Computing and Commerce Association"
						value={form.fullName}
						onChange={handleChange("fullName")}
					/>
				</Field>
				<Field>
					<FieldLabel htmlFor="short-name">
						Club Short Name/Abbreviation
					</FieldLabel>
					<Input
						id="short-name"
						placeholder="e.g. CCA"
						value={form.shortName}
						onChange={handleChange("shortName")}
					/>
				</Field>
				<Field>
					<FieldLabel htmlFor="contact-email">Club Email</FieldLabel>
					<Input
						id="club-email"
						type="email"
						placeholder="e.g. cca@monashclubs.org"
						value={form.clubEmail}
						onChange={handleChange("clubEmail")}
					/>
				</Field>
				<FieldGroup className="gap-y-2">
					<FieldLabel>Registered Admin(s)</FieldLabel>
					{adminEmails.map((entry) => (
						<div key={entry.id} className="flex gap-2 items-center">
							<Input
								type="email"
								placeholder="e.g. abcd0001@student.monash.edu"
								value={entry.value}
								onChange={(e) =>
									handleAdminEmailChange(entry.id, e.target.value)
								}
							/>
							{adminEmails.length > 1 && (
								<Button
									type="button"
									variant="destructive"
									onClick={() => removeAdminEmail(entry.id)}
								>
									<IconTrash className="size-4" />
								</Button>
							)}
						</div>
					))}
					<Button type="button" variant="outline" onClick={addAdminEmail}>
						<IconUserPlus className="size-4 mr-1" />
						Add more email
					</Button>
				</FieldGroup>

				<div className="flex gap-2 pt-4">
					<Button type="button" onClick={handleSubmit}>
						<IconPlus />
						Create Club
					</Button>
					<Button
						type="button"
						variant="outline"
						onClick={() => router.push("/clubs")}
					>
						<IconCancel />
						Cancel
					</Button>
				</div>
			</div>
		</div>
	);
}
