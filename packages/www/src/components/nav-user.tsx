"use client";

import {
	BellIcon,
	CircleUserRoundIcon,
	EllipsisVerticalIcon,
	LogOutIcon,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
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
import { Skeleton } from "./ui/skeleton";

export function NavUser({
	user,
}: {
	user: {
		avatar: string;
	};
}) {
	const { data: profile, error, isPending } = useProfile();
	const { isMobile } = useSidebar();

	if (error) return <>Error: {error.message}</>; // TODO

	const profileName = `${profile?.firstName} ${profile?.lastName}`;
	const profileInitials = `${profile?.firstName?.[0] ?? ""}${profile?.lastName?.[0] ?? ""}`;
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
								<Avatar className="size-8 rounded-lg grayscale">
									<AvatarImage src={user.avatar} alt={profileName} />
									<AvatarFallback className="rounded-lg">
										{profileInitials}
									</AvatarFallback>
								</Avatar>
								<div className="grid flex-1 text-start text-sm leading-tight">
									<span className="truncate font-medium">{profileName}</span>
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
							<DropdownMenuItem>
								<BellIcon />
								Notifications
							</DropdownMenuItem>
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
