"use client";

import type { User } from "@myelect.io/client";
import {
	IconBuildingCommunity,
	IconDashboard,
	IconFileCheck,
	IconListDetails,
	IconLock,
	IconNotification,
	IconUsers,
} from "@tabler/icons-react";
import { AccessibilityIcon, VoteIcon } from "lucide-react";
import Link from "next/link";
import { type ComponentProps, useMemo } from "react";
import { NavDocuments } from "@/components/nav-documents";
import { NavMain } from "@/components/nav-main";
import { NavSecondary } from "@/components/nav-secondary";
import { NavUser } from "@/components/nav-user";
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

const data = {
	navMain: [
		{
			title: "Dashboard",
			url: "/dashboard",
			icon: <IconDashboard />,
		},
		{
			title: "Elections",
			url: "/elections",
			icon: <IconFileCheck />,
		},
		{
			title: "Clubs",
			url: "/clubs",
			icon: <IconListDetails />,
		},
		{
			title: "Notifications",
			url: "/notifications",
			icon: <IconNotification />,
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
		icon: <IconBuildingCommunity />,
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
