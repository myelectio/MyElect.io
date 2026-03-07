import { AppSidebar } from "@/components/app-sidebar";
import { ScrollableCards } from "@/components/scrollable-cards";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

import { ProfileCard } from "@/components/profile-card";
import { AddEventCards } from "@/components/add-event";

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
							<h1 className="text-3xl font-bold px-6 lg:px-8">Voting Events</h1>{" "}
							<text className="text-muted-foreground px-6 lg:px-8">
								Manage and create voting events for your organisation.
							</text>
							<AddEventCards />
						</div>
					</div>
				</div>
			</SidebarInset>
		</SidebarProvider>
	);
}
