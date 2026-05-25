import { DashboardElectionsSection } from "@/app/(authenticated)/(console)/dashboard/dashboard-elections-section";
import { getClubsAsAdmin, getElections, getProfile } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import DashboardStatisticsSection from "./dashboard-statistics-section";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
	const api = await getServerApi();
	const [elections, adminClubs, isSuperAdmin] = await Promise.all([
		getElections(api),
		getClubsAsAdmin(api),
		getProfile(api).then((profile) => profile.isSuperAdmin),
	]);
	const isClubAdmin = adminClubs.length > 0;

	return (
		<div className="flex flex-col gap-y-8">
			<div>
				<h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
			</div>
			{(isClubAdmin || isSuperAdmin) && (
				<DashboardStatisticsSection clubs={adminClubs} elections={elections} />
			)}
			<DashboardElectionsSection elections={elections} />
		</div>
	);
}
