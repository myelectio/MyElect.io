import type { CSSProperties } from "react";
import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { getAdminClubs, getClubs, getProfile } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";

export default async function ConsoleLayout({ children }: LayoutProps<"/">) {
	const api = await getServerApi();
	const userIsSuperAdmin = await getProfile(api).then(
		(profile) => profile.isSuperAdmin,
	);
	const adminClubs = await getAdminClubs(api);
	const userIsClubAdmin = adminClubs.length > 0;

	const accessibleClubs: { id: number; name: string }[] = userIsSuperAdmin
		? (await getClubs(api)).map((c) => ({ id: c.id, name: c.name }))
		: adminClubs;

	return (
		<SidebarProvider
			style={
				{
					"--sidebar-width": "calc(var(--spacing) * 72)",
					"--header-height": "calc(var(--spacing) * 12)",
				} as CSSProperties
			}
		>
			<AppSidebar
				variant="inset"
				isClubAdmin={userIsClubAdmin}
				isSuperAdmin={userIsSuperAdmin}
				accessibleClubs={accessibleClubs}
			/>
			<SidebarInset>
				<SiteHeader />
				<div className="flex flex-1 flex-col">
					<div className="@container/main flex flex-1 flex-col gap-2">
						<div className="flex flex-col p-6">{children}</div>
					</div>
				</div>
			</SidebarInset>
		</SidebarProvider>
	);
}
