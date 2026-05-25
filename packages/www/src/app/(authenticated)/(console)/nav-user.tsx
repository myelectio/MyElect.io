"use client";

import type { User } from "@myelect.io/client";
import {
	BadgeCheck,
	CircleUserRoundIcon,
	EllipsisVerticalIcon,
	LogOutIcon,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuLinkItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	useSidebar,
} from "@/components/ui/sidebar";
import useAvatar from "@/hooks/use-avatar";
import { Badge } from "../../../components/ui/badge";
import { Skeleton } from "../../../components/ui/skeleton";

type Props = {
	profile: Pick<User, "email" | "firstName" | "lastName">;
	isSuperAdmin: boolean;
};

export function NavUser({ profile, isSuperAdmin }: Props) {
	const { isMobile } = useSidebar();
	const { data: avatar, isPending } = useAvatar();
	const profileName = `${profile.firstName} ${profile.lastName}`;
	const profileInitials = `${profile.firstName[0]}${profile.lastName[0]}`;

	return (
		<SidebarMenu>
			<SidebarMenuItem>
				<DropdownMenu>
					<DropdownMenuTrigger
						render={
							<SidebarMenuButton size="lg" className="aria-expanded:bg-muted" />
						}
					>
						{isPending ? (
							<Skeleton className="size-8 rounded-full" />
						) : (
							<Avatar className="size-8 rounded-lg">
								<AvatarImage src={avatar} alt={profileName} />
								<AvatarFallback className="rounded-lg">
									{profileInitials}
								</AvatarFallback>
							</Avatar>
						)}
						<div className="grid flex-1 text-start text-sm leading-tight">
							<div className="flex min-w-0 items-center gap-x-1">
								<span className="truncate font-medium">{profileName}</span>
								{isSuperAdmin && (
									<Badge className="shrink-0 dark:bg-white-950 dark:text-white-300">
										<BadgeCheck data-icon="inline-start" />
										Super Admin
									</Badge>
								)}
							</div>
							<span className="truncate text-xs text-foreground/70">
								{profile.email}
							</span>
						</div>
						<EllipsisVerticalIcon className="ms-auto size-4" />
					</DropdownMenuTrigger>
					<DropdownMenuContent
						className="min-w-56"
						side={isMobile ? "bottom" : "right"}
						align="end"
						sideOffset={4}
					>
						<DropdownMenuGroup>
							<DropdownMenuLinkItem href="/settings/profile">
								<CircleUserRoundIcon />
								Profile
							</DropdownMenuLinkItem>
						</DropdownMenuGroup>
						<DropdownMenuSeparator />
						<DropdownMenuLinkItem href="/logout">
							<LogOutIcon />
							Log out
						</DropdownMenuLinkItem>
					</DropdownMenuContent>
				</DropdownMenu>
			</SidebarMenuItem>
		</SidebarMenu>
	);
}
