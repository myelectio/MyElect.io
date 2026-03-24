"use client";

import {
  IconBuildingCommunity,
  IconDashboard,
  IconListDetails,
  IconLock,
  IconUsers,
} from "@tabler/icons-react";
import { AccessibilityIcon, CircleHelpIcon, CommandIcon } from "lucide-react";
import Link from "next/link";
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
import { clubs } from "@/data/clubs";

const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: <IconDashboard />,
    },
  ],
  navManagedClubs: [
    {
      title: "Overview",
      url: "/admin",
      icon: <IconBuildingCommunity />,
    },
    ...clubs.map((c) => ({
      title: c.shortName,
      url: `/clubs/${c.id}`,
      icon: <IconListDetails />,
    })),
  ],
  navReqAccess: [
    {
      title: "Request Access",
      url: "/request-access",
      icon: <IconLock />,
    },
  ],
  navSuperAdmin: [
    {
      title: "Overview",
      url: "/super-admin",
      icon: <IconDashboard />,
    },
    {
      title: "Manage Clubs",
      url: "/super-admin/clubs",
      icon: <IconListDetails />,
    },
    {
      title: "Manage Users",
      url: "/super-admin/users",
      icon: <IconUsers />,
    },
  ],
  navSecondary: [
    {
      title: "Accessibility",
      url: "/accessibility",
      icon: <AccessibilityIcon />,
    },
    {
      title: "Get Help",
      url: "#",
      icon: <CircleHelpIcon />,
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const isAdmin = true; // TODO
  const isSuperAdmin = false; // TODO
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              className="data-[slot=sidebar-menu-button]:p-1.5!"
              render={<Link href="#" />}
            >
              <CommandIcon className="size-5!" />
              <span className="text-base font-semibold">MyElect.io</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        {isAdmin && !isSuperAdmin && (
          <NavDocuments items={data.navManagedClubs} />
        )}
        {isSuperAdmin && (
          <NavDocuments items={data.navSuperAdmin} label="Super Admin" />
        )}
        {!isAdmin && !isSuperAdmin && (
          <NavDocuments items={data.navReqAccess} label="Access" />
        )}
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  );
}
