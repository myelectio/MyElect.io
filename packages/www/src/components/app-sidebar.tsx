"use client";

import {
	IconDashboard,
	IconFileCheck,
	IconListDetails,
	IconLock,
	IconNotification,
	IconUsers,
} from "@tabler/icons-react";
import { AccessibilityIcon, VoteIcon } from "lucide-react";
import Link from "next/link";
import type { ComponentProps } from "react";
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
			title: "Notifications",
			url: "/notifications",
			icon: <IconNotification />,
		},
	],
	navReqAccess: [
		{
			title: "Role Escalation Requests",
			url: "/requests",
			icon: <IconLock />,
		},
	],
	navSuperAdmin: [
		{
			title: "Manage Clubs",
			url: "/clubs",
			icon: <IconListDetails />,
		},
		{
			title: "Manage Users",
			url: "/users",
			icon: <IconUsers />,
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

export function AppSidebar({ ...props }: ComponentProps<typeof Sidebar>) {
	const isAdmin = true; // TODO
	const isSuperAdmin = true; // TODO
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
				<NavMain items={data.navMain} />
				{!isAdmin && !isSuperAdmin && (
					<NavDocuments items={data.navReqAccess} label="Access" />
				)}
				{isSuperAdmin && (
					<NavDocuments items={data.navSuperAdmin} label="Super Admin" />
				)}
				<NavSecondary items={data.navSecondary} className="mt-auto" />
			</SidebarContent>
			<SidebarFooter>
				<NavUser />
			</SidebarFooter>
		</Sidebar>
	);
}
