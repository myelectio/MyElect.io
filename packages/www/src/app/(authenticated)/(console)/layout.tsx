import type { CSSProperties } from "react";
import { AccessibilityProvider } from "@/components/accessibility-provider";
import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import {
	getAccessibilitySettings,
	getClubsAsAdmin,
	getProfile,
} from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { fetchAccessibilitySettings } from "./actions";

export default async function ConsoleLayout({ children }: LayoutProps<"/">) {
	const api = await getServerApi();
	const [profile, adminClubs, accessibilitySettings] = await Promise.all([
		getProfile(api),
		getClubsAsAdmin(api),
		getAccessibilitySettings(api),
	]);
	const isSuperAdmin = profile.isSuperAdmin;
	const isClubAdmin = !!adminClubs.length;

	return (
		<AccessibilityProvider
			fetchValue={fetchAccessibilitySettings}
			initialValue={accessibilitySettings}
		>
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
					<SiteHeader />
					<div className="flex flex-1 flex-col">
						<div className="@container/main flex flex-1 flex-col gap-2">
							<div className="flex flex-col p-6">{children}</div>
						</div>
					</div>
				</SidebarInset>
			</SidebarProvider>
		</AccessibilityProvider>
	);
}
