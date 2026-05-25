import type { ElectionStatus } from "@myelect.io/client";
import { IconPlus } from "@tabler/icons-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getClubsAsAdmin, getElections } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { ElectionsList } from "./elections-list";

const STATUS_ORDER: Record<ElectionStatus, number> = {
	ACTIVE: 0,
	PENDING: 1,
	ENDED: 2,
	DRAFT: 3,
};

export const dynamic = "force-dynamic";

export default async function ElectionsPage() {
	const api = await getServerApi();
	const [allElections, adminClubs] = await Promise.all([
		getElections(api),
		getClubsAsAdmin(api),
	]);
	const adminClubIds = new Set(adminClubs.map((c) => c.id));
	const isClubAdmin = adminClubIds.size > 0;
	const visible = allElections.filter(
		(e) => e.status !== "DRAFT" || adminClubIds.has(e.clubId),
	);
	const elections = [...visible].sort((a, b) => {
		const statusDiff = STATUS_ORDER[a.status] - STATUS_ORDER[b.status];
		if (statusDiff !== 0) return statusDiff;
		return (
			Number(adminClubIds.has(b.clubId)) - Number(adminClubIds.has(a.clubId))
		);
	});
	const showDraftTab = elections.some((e) => e.status === "DRAFT");

	return (
		<div className="flex flex-col gap-y-8">
			<div className="flex flex-col lg:flex-row gap-y-4">
				<div className="flex-1">
					<h1 className="text-3xl font-semibold tracking-tight mb-2">
						Elections
					</h1>
					<p className="text-sm text-muted-foreground">
						View all ongoing, past, and upcoming elections.
					</p>
				</div>
				<div>
					{isClubAdmin && (
						<Button
							nativeButton={false}
							render={<Link href="/elections/new" />}
						>
							<IconPlus />
							Create election
						</Button>
					)}
				</div>
			</div>
			<ElectionsList elections={elections} showDraftTab={showDraftTab} />
		</div>
	);
}
