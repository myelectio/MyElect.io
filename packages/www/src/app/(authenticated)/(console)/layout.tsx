import type { CSSProperties } from "react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { getClubsAsAdmin, getProfile } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { AppSidebar } from "./app-sidebar";
import { SiteHeader } from "./site-header";

export default async function ConsoleLayout({
	children,
	breadcrumbs,
}: LayoutProps<"/">) {
	const api = await getServerApi();
	const [profile, adminClubs] = await Promise.all([
		getProfile(api),
		getClubsAsAdmin(api),
	]);
	const isSuperAdmin = profile.isSuperAdmin;
	const isClubAdmin = !!adminClubs.length;

	return (
		<SidebarProvider
			className="dark"
			style={
				{
					"--sidebar-width": "calc(var(--spacing) * 72)",
					"--header-height": "calc(var(--spacing) * 12)",
				} as CSSProperties
			}
		>
			<AppSidebar
				variant="inset"
				profile={profile}
				isClubAdmin={isClubAdmin}
				isSuperAdmin={isSuperAdmin}
				accessibleClubs={adminClubs}
			/>
			<SidebarInset className="light">
				<SiteHeader breadcrumbs={breadcrumbs} />
				<div className="flex flex-1 flex-col">
					<div className="@container/main flex flex-1 flex-col gap-2">
						<div className="flex flex-col p-6">{children}</div>
					</div>
				</div>
			</SidebarInset>
		</SidebarProvider>
	);
}
