import { ClubsSection } from "@/app/(authenticated)/(console)/dashboard/clubs-section";
import { ElectionsSection } from "@/app/(authenticated)/(console)/dashboard/elections-section";

export default function DashboardPage() {
	return (
		<div>
			<div className="mb-8">
				<ElectionsSection />
			</div>
			<div>
				<ClubsSection />
			</div>
		</div>
	);
}
