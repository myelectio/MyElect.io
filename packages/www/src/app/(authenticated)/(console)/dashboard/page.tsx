import { ElectionsSection } from "@/app/(authenticated)/(console)/dashboard/elections-section";
import { getClubs, getElections } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import ClubsSection from "./clubs-section";
import StatisticsSection from "./statistics-section";

export default async function DashboardPage() {
	const api = await getServerApi();
	const [clubs, elections] = await Promise.all([
		getClubs(api),
		getElections(api),
	]);

	return (
		<div className="flex flex-col gap-y-8">
			<div>
				<h2 className="text-3xl font-semibold tracking-tight">Dashboard</h2>
			</div>
			<StatisticsSection clubs={clubs} elections={elections} />
			<ElectionsSection elections={elections} />
			<ClubsSection clubs={clubs}></ClubsSection>
		</div>
	);
}
