import type { CSSProperties } from "react";
import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { getClubs } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { getServerAuth } from "@/lib/firebase/server-app";
import { getUserRoles, isClubAdmin, isSuperAdmin } from "@/lib/roles";

export default async function ConsoleLayout({ children }: LayoutProps<"/">) {
	const { currentUser } = await getServerAuth();
	const userRoles = currentUser ? await getUserRoles(currentUser.uid) : [];
	const userIsSuperAdmin = isSuperAdmin(userRoles);
	const userIsClubAdmin = isClubAdmin(userRoles);

	let accessibleClubs: { id: number; name: string }[] = [];
	if (userRoles.length > 0) {
		const allClubs = await getClubs(await getServerApi());
		const accessibleClubIds = new Set(
			userRoles
				.filter((r) => r.club_id !== null)
				.map((r) => r.club_id as string),
		);
		accessibleClubs = userIsSuperAdmin
			? allClubs.map((c) => ({ id: c.id, name: c.name }))
			: allClubs
					.filter((c) => accessibleClubIds.has(`${c.id}`))
					.map((c) => ({ id: c.id, name: c.name }));
	}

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
