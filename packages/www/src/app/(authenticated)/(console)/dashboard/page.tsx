import { ElectionsSection } from "@/app/(authenticated)/(console)/dashboard/elections-section";
import getServerApi from "@/lib/api/server";
import ClubsSection from "./clubs-section";
import StatisticsSection from "./statistics-section";

export default async function DashboardPage() {
	const api = await getServerApi();
	const [clubs, elections] = await Promise.all([
		api.clubs.$get().then((response) => response.json()),
		api.elections.$get().then((response) => response.json()),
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
