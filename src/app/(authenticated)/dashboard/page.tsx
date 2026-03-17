import { ClubsSection } from "@/components/clubs-section";
import { ElectionsSection } from "@/components/elections-section";

export default function DashboardPage() {
	return (
		<div className="p-8">
			<div className="mb-8">
				<ElectionsSection />
			</div>
			<div>
				<ClubsSection />
			</div>
		</div>
	);
}
