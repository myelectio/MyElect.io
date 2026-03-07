import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

import PieCharts from "@/components/pie-chart";
import { VisitorChart } from "@/components/visitor-chart";
import StudentBarChart from "@/components/bar-chart";
import StudentVerticalBarChart from "@/components/vertical-bar-chart";

export default function StudentCouncil() {
	return (
		<SidebarProvider
			style={
				{
					"--sidebar-width": "calc(var(--spacing) * 72)",
					"--header-height": "calc(var(--spacing) * 12)",
				} as React.CSSProperties
			}
		>
			<AppSidebar variant="inset" />
			<SidebarInset>
				<SiteHeader />
				<div className="flex flex-1 flex-col">
					<div className="@container/main flex flex-1 flex-col gap-2">
						<div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
							<div className="px-4 lg:px-6">
								<VisitorChart />
							</div>
							<div className="grid grid-cols-3 px-4 lg:px-6">
								<div className="px-4 lg:px-6">
									<div className="text-lg font-bold text-center">
										Vote Participation
									</div>
									<PieCharts />
								</div>
								<div className="px-4 lg:px-6">
									<div className="text-lg font-bold text-center">
										Year Distribution
									</div>
									<StudentBarChart />
								</div>
							</div>
						</div>
						<div className="px-4 lg:px-6">
							<div className="text-lg font-bold text-center">
								Faculty Distribution
							</div>
							<StudentVerticalBarChart />
						</div>
					</div>
				</div>
			</SidebarInset>
		</SidebarProvider>
	);
}
