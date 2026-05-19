"use client";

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
import useProfile from "@/hooks/use-profile";
import { Badge } from "./ui/badge";
import { Skeleton } from "./ui/skeleton";

export function NavUser() {
	const { isMobile } = useSidebar();
	const { data: profile, error, isPending } = useProfile();

	if (error) return <>Error: {error.message}</>; // TODO

	const profileName = `${profile?.firstName} ${profile?.lastName}`;
	const profileInitials = `${profile?.firstName?.[0] ?? ""}${profile?.lastName?.[0] ?? ""}`;
	const isSuperAdmin = profile?.isSuperAdmin;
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
							<>
								<Skeleton className="size-8 rounded-lg" />
								<div className="grid flex-1 gap-1">
									<Skeleton className="h-3 w-24" />
									<Skeleton className="h-3 w-32" />
								</div>
							</>
						) : (
							<>
								<Avatar className="size-8 rounded-lg">
									<AvatarImage src={profile.avatar} alt={profileName} />
									<AvatarFallback className="rounded-lg">
										{profileInitials}
									</AvatarFallback>
								</Avatar>
								<div className="grid flex-1 text-start text-sm leading-tight">
									<div className="flex gap-x-1">
										<span className="truncate font-medium">{profileName}</span>
										{isSuperAdmin && (
											<Badge className="dark:bg-white-950 dark:text-white-300">
												<BadgeCheck data-icon="inline-start" />
												Super Admin
											</Badge>
										)}
									</div>

									<span className="truncate text-xs text-foreground/70">
										{profile?.email}
									</span>
								</div>
							</>
						)}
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
