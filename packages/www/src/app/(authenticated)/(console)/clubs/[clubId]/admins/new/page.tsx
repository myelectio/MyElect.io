import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";
import {
	addClubMembership,
	getClub,
	getClubAdmins,
	getClubMembers,
	getProfile,
	getUsers,
} from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { NewClubMembershipClientPage } from "../../_components/new-membership-client-page";

export default async function NewClubAdminPage({
	params,
}: {
	params: Promise<{ clubId: string }>;
}) {
	const { clubId } = await params;

	const api = await getServerApi();
	const [club, admins, members, users] = await Promise.all([
		getClub(api, clubId),
		getClubAdmins(api, clubId),
		getClubMembers(api, clubId),
		getUsers(api),
	]);
	if (!club) notFound();

	const taken = new Set([
		...admins.map((m) => m.user.id),
		...members.map((m) => m.user.id),
	]);

	async function handleSubmit(formData: { userId: number }) {
		"use server";
		await addClubMembership(await getServerApi(), clubId, {
			userId: formData.userId,
			role: "ADMIN",
		});
		revalidatePath(`/clubs/${clubId}`);
		redirect(`/clubs/${clubId}`);
	}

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
