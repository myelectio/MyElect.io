import { ElectionsSection } from "@/app/(authenticated)/(console)/dashboard/elections-section";
import {
	getClubs,
	getClubsAsAdmin,
	getElections,
	getProfile,
} from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import DashboardStatisticsSection from "./dashboard-statistics-section";

export default async function DashboardPage() {
	const api = await getServerApi();
	const [clubs, elections, isClubAdmin, isSuperAdmin] = await Promise.all([
		getClubs(api),
		getElections(api),
		getClubsAsAdmin(api).then((clubs) => clubs.length > 0),
		getProfile(api).then((profile) => profile.isSuperAdmin),
	]);

	return (
		<div className="flex flex-col gap-y-8">
			<div>
				<h2 className="text-3xl font-semibold tracking-tight">Dashboard</h2>
			</div>
			{(isClubAdmin || isSuperAdmin) && (
				<DashboardStatisticsSection clubs={clubs} elections={elections} />
			)}
			<ElectionsSection elections={elections} />
		</div>
	);
}
