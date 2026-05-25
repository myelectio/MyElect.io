import Link from "next/link";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
	createEscalationRequest,
	getClubsAsMember,
	getEscalationRequests,
	getProfile,
} from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { RequestAccessClientPage } from "./client-page";

const handleSubmit = async (formData: {
	clubId: string;
	reason: string;
}): Promise<{ error: string } | undefined> => {
	"use server";

	try {
		await createEscalationRequest(await getServerApi(), formData.clubId, {
			reason: formData.reason,
		});
	} catch (e) {
		return {
			error:
				e instanceof Error
					? e.message
					: "Failed to submit request. Please try again.",
		};
	}
	redirect("/role-escalation");
};

export const dynamic = "force-dynamic";

export default async () => {
	const api = await getServerApi();
	const [profile, clubs, existingRequests] = await Promise.all([
		getProfile(api),
		getClubsAsMember(api),
		getEscalationRequests(api),
	]);
	if (profile.isSuperAdmin) redirect("/role-escalation");
	const pendingClubIds = new Set(existingRequests.map((r) => r.club.id));
	const availableClubs = clubs.filter((c) => !pendingClubIds.has(c.id));

	return (
		<div className="flex flex-col gap-y-8">
			<div>
				<h1 className="text-3xl font-semibold tracking-tight mb-2">
					Role escalation request
				</h1>
				<p className="text-sm text-muted-foreground">
					Submit a request to gain access to manage a club.
				</p>
			</div>
			{availableClubs.length === 0 ? (
				<div className="flex flex-col gap-y-4">
					<p className="text-sm text-muted-foreground">
						You already have a pending request for all clubs you are a member
						of.
					</p>
					<div>
						<Button
							variant="outline"
							nativeButton={false}
							render={<Link href="/role-escalation" />}
						>
							Back to role escalation
						</Button>
					</div>
				</div>
			) : (
				<RequestAccessClientPage
					clubs={availableClubs}
					onSubmit={handleSubmit}
				/>
			)}
		</div>
	);
};
