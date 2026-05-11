"use client";

import { IconCancel, IconUserPlus } from "@tabler/icons-react";
import { useParams, useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { addMembership } from "@/actions/clubs";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function AddAdminPage() {
	const params = useParams<{ clubId: string }>();
	const router = useRouter();
	const clubId = Number(params.clubId);

	const [studentId, setStudentId] = useState("");
	const [isPending, startTransition] = useTransition();

	const handleSubmit = () => {
		const id = Number(studentId);
		if (!id) return;
		startTransition(async () => {
			await addMembership(clubId, id, "ADMIN");
			router.push(`/clubs/${clubId}/admins`);
		});
	};

	return (
		<div className="flex flex-col gap-y-8">
			<div>
				<h2 className="text-3xl font-semibold tracking-tight mb-2">
					Add Admin
				</h2>
				<p className="text-sm text-muted-foreground">
					Grant admin access to a club member.
				</p>
			</div>

			<div className="flex flex-col gap-y-4 max-w-md">
				<Field>
					<FieldLabel htmlFor="student-id">Student ID</FieldLabel>
					<Input
						id="student-id"
						type="number"
						placeholder="e.g. 12345678"
						value={studentId}
						onChange={(e) => setStudentId(e.target.value)}
					/>
				</Field>

				<div className="flex gap-2 pt-4">
					<Button
						type="button"
						onClick={handleSubmit}
						disabled={!studentId || isPending}
					>
						<IconUserPlus className="size-4 mr-1" />
						{isPending ? "Adding..." : "Add Admin"}
					</Button>
					<Button
						type="button"
						variant="outline"
						onClick={() => router.push(`/clubs/${clubId}/admins`)}
						disabled={isPending}
					>
						<IconCancel className="size-4 mr-1" />
						Cancel
					</Button>
				</div>
			</div>
		</div>
	);
}
