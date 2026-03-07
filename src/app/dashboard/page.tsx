import { AppSidebar } from "@/components/app-sidebar";
import { ScrollableCards } from "@/components/scrollable-cards";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

import { ProfileCard } from "@/components/profile-card";
import { DataTable } from "@/components/data-table";

export default function Page() {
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
							<h1 className="text-3xl font-bold px-6 lg:px-8">My Profile</h1>{" "}
							<ProfileCard />
							<h2 className="text-2xl font-bold px-6 lg:px-8">
								Your Organisations
							</h2>
							<div className="px-6 lg:px-8">
								<table className="w-full border rounded-lg overflow-hidden">
									<thead className="bg-muted">
										<tr className="text-left">
											<th className="p-3">Organisation</th>
											<th className="p-3">Role</th>
											<th className="p-3">Joined</th>
										</tr>
									</thead>
									<tbody>
										<tr className="border-t">
											<td className="p-3 font-medium">
												PPIA Monash University
											</td>
											<td className="p-3">Voter</td>
											<td className="p-3">2025</td>
										</tr>

										<tr className="border-t">
											<td className="p-3 font-medium">
												Monash Association of Coding
											</td>
											<td className="p-3">Admin</td>
											<td className="p-3">2024</td>
										</tr>
									</tbody>
								</table>
							</div>
							<h1 className="text-3xl font-bold px-6 lg:px-8">Voting Events</h1>{" "}
							<ScrollableCards />
						</div>
					</div>
				</div>
			</SidebarInset>
		</SidebarProvider>
	);
}
