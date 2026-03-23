import { ClubsSection } from "@/app/(authenticated)/(console)/dashboard/clubs-section";
import { ElectionsSection } from "@/app/(authenticated)/(console)/dashboard/elections-section";
import { clubs } from "@/data/clubs";
import { elections } from "@/data/elections";
import { memberships } from "@/data/memberships";

export default function DashboardPage() {
	const userId = "1";
	const userMemberships = memberships
		.filter((m) => m.userId === userId)
		.map((m) => ({ ...m, club: clubs.find((c) => c.id === m.clubId)! }));
	const userClubIds = userMemberships.map((m) => m.clubId);
	const userElections = elections.filter((e) => userClubIds.includes(e.clubId));
	return (
		<div>
			<div className="mb-8">
				<ElectionsSection elections={userElections} />
			</div>
			<div>
				<ClubsSection memberships={userMemberships} />
			</div>
		</div>
	);
}
