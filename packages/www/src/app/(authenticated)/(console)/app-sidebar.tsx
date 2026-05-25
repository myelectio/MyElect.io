"use client";

import type { User } from "@myelect.io/client";
import { IconLock, IconUsers } from "@tabler/icons-react";
import {
	AccessibilityIcon,
	BellIcon,
	BuildingIcon,
	FileCheckIcon,
	LayoutDashboardIcon,
	VoteIcon,
} from "lucide-react";
import Link from "next/link";
import { type ComponentProps, useMemo } from "react";
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
} from "@/components/ui/sidebar";
import { APP_NAME } from "@/lib/config";
import { NavDocuments } from "./nav-documents";
import { NavMain } from "./nav-main";
import { NavSecondary } from "./nav-secondary";
import { NavUser } from "./nav-user";

const data = {
	navMain: [
		{
			title: "Dashboard",
			url: "/dashboard",
			icon: <LayoutDashboardIcon />,
		},
		{
			title: "Elections",
			url: "/elections",
			icon: <FileCheckIcon />,
		},
		{
			title: "Clubs",
			url: "/clubs",
			icon: <BuildingIcon />,
		},
		{
			title: "Notifications",
			url: "/notifications",
			icon: <BellIcon />,
		},
	],
	navSuperAdmin: [
		{
			title: "Users",
			url: "/users",
			icon: <IconUsers />,
		},
	],
	navReqAccess: [
		{
			title: "Role escalation",
			url: "/role-escalation",
			icon: <IconLock />,
		},
	],

	navSecondary: [
		{
			title: "Accessibility",
			url: "/accessibility",
			icon: <AccessibilityIcon />,
		},
	],
};

type AppSidebarProps = ComponentProps<typeof Sidebar> & {
	profile: Pick<User, "email" | "firstName" | "lastName">;
	isClubAdmin: boolean;
	isSuperAdmin: boolean;
	accessibleClubs: { id: number; name: string }[];
};

export function AppSidebar({
	profile,
	isClubAdmin,
	isSuperAdmin,
	accessibleClubs,
	...props
}: AppSidebarProps) {
	const navMain = useMemo(() => {
		const items = [data.navMain];
		if (isSuperAdmin) items.push(data.navSuperAdmin);
		items.push(data.navReqAccess);
		return items.flat();
	}, [isSuperAdmin]);
	const navYourClubs = accessibleClubs.map((club) => ({
		title: club.name,
		url: `/clubs/${club.id}`,
		icon: <BuildingIcon />,
	}));
	return (
		<Sidebar collapsible="offcanvas" {...props}>
			<SidebarHeader>
				<SidebarMenu>
					<SidebarMenuItem>
						<SidebarMenuButton
							className="data-[slot=sidebar-menu-button]:p-1.5!"
							render={<Link href="/" />}
						>
							<VoteIcon className="size-5!" />
							<span className="text-base font-semibold">{APP_NAME}</span>
						</SidebarMenuButton>
					</SidebarMenuItem>
				</SidebarMenu>
			</SidebarHeader>
			<SidebarContent>
				<NavMain items={navMain} isClubAdmin={isClubAdmin} />
				{!!navYourClubs.length && (
					<NavDocuments items={navYourClubs} label="Managed clubs" />
				)}
				<NavSecondary items={data.navSecondary} className="mt-auto" />
			</SidebarContent>
			<SidebarFooter>
				<NavUser profile={profile} isSuperAdmin={isSuperAdmin} />
			</SidebarFooter>
		</Sidebar>
	);
}
