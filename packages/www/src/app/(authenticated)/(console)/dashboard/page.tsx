import { ElectionsSection } from "@/app/(authenticated)/(console)/dashboard/elections-section";
import { clubs } from "@/data/clubs";
import { elections } from "@/data/elections";
import { memberships } from "@/data/memberships";
import ClubsSection from "./clubs-section";
import StatisticsSection from "./statistics-section";

export default function DashboardPage() {
	const userId = "1";
	const userMemberships = memberships
		.filter((m) => m.userId === userId)
		.map((m) => {
			const club = clubs.find((c) => c.id === m.clubId);
			if (!club) throw new Error(); // TODO
			return { ...m, club };
		});
	const userClubIds = userMemberships.map((m) => m.clubId);
	const userClubs = userMemberships.map((m) => m.club);
	const userElections = elections.filter((e) => userClubIds.includes(e.clubId));
	return (
		<div className="flex flex-col gap-y-8">
			<div>
				<h2 className="text-3xl font-semibold tracking-tight">
					Welcome, {userId}!
				</h2>
			</div>
			<StatisticsSection clubs={clubs} elections={elections} />
			<ElectionsSection elections={userElections} />
			<ClubsSection clubs={userClubs}></ClubsSection>
		</div>
	);
}
