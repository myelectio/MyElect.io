"use client";

import type { Notification } from "@myelect.io/client";
import { IconTrash } from "@tabler/icons-react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { AnimatePresence } from "motion/react";
import { startTransition, useCallback } from "react";
import { toast } from "sonner";
import { ConfirmationDialog } from "@/components/confirmation-dialog";
import { MotionDiv, MotionP } from "@/components/motion";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardAction,
	CardContent,
	CardDescription,
	CardHeader,
	type CardProps,
	CardTitle,
} from "@/components/ui/card";

type NotificationCardProps = CardProps & {
	notification: Notification;
	onNotificationDelete: () => void;
};

const NotificationCard = ({
	notification,
	onNotificationDelete,
	...props
}: NotificationCardProps) => (
	<Card key={notification.id} {...props}>
		<CardHeader>
			<CardTitle className="text-base">{notification.title}</CardTitle>
			<CardDescription>
				{new Date(notification.createdAt).toLocaleString("en-AU", {
					dateStyle: "full",
					timeStyle: "medium",
				})}
			</CardDescription>
			<CardAction>
				<ConfirmationDialog
					title={`Delete this notification?`}
					onConfirm={onNotificationDelete}
				>
					<Button size="sm" variant="destructive">
						<IconTrash className="size-4" /> Delete
					</Button>
				</ConfirmationDialog>
			</CardAction>
		</CardHeader>
		<CardContent>{notification.body}</CardContent>
	</Card>
);

type NotificationListProps = {
	notifications: Notification[];
	onNotificationsDelete: () => void;
	onNotificationDelete: (notificationId: Notification["id"]) => void;
};

export const NotificationList = ({
	notifications,
	onNotificationsDelete,
	onNotificationDelete,
}: NotificationListProps) => (
	<div className="flex flex-col gap-y-8">
		{/* Heading */}
		<div className="flex flex-col lg:flex-row lg:justify-between gap-4">
			<div>
				<h1 className="text-3xl font-semibold tracking-tight mb-2">
					Notifications
				</h1>
				<p className="text-sm text-muted-foreground">
					View all notifications available for you.
				</p>
			</div>
			<div>
				{notifications.length > 0 && (
					<ConfirmationDialog
						title="Delete all notifications?"
						onConfirm={onNotificationsDelete}
					>
						<Button variant="destructive">
							<IconTrash className="size-4" /> Delete all
						</Button>
					</ConfirmationDialog>
				)}
			</div>
		</div>
		<div>
			{/* Notifications */}
			<AnimatePresence>
				{!notifications.length && (
					<MotionP
						exit={{ opacity: 0 }}
						className="text-sm text-muted-foreground"
					>
						No notifications available.
					</MotionP>
				)}
			</AnimatePresence>
			<div className="flex flex-col gap-y-4">
				<AnimatePresence>
					{notifications.map((notification) => (
						<NotificationCard
							key={notification.id}
							notification={notification}
							onNotificationDelete={() => onNotificationDelete(notification.id)}
							render={<MotionDiv layout exit={{ opacity: 0 }} />}
						/>
					))}
				</AnimatePresence>
			</div>
		</div>
	</div>
);

type Props = {
	fetchNotifications: () => Promise<Notification[]>;
	initialNotifications: Notification[];
	onNotificationsDelete: () => Promise<void>;
	onNotificationDelete: (notificationId: Notification["id"]) => Promise<void>;
};

export default ({
	fetchNotifications,
	initialNotifications,
	onNotificationsDelete,
	onNotificationDelete,
}: Props) => {
	const queryClient = useQueryClient();
	const { data: notifications } = useQuery({
		queryKey: ["notifications"],
		queryFn: fetchNotifications,
		initialData: initialNotifications,
		refetchInterval: 30_000,
		refetchIntervalInBackground: true,
	});

	const handleNotificationsDelete = useCallback(() => {
		startTransition(async () => {
			const prevNotifications = notifications;
			const nextNotifications = [] satisfies Notification[];
			queryClient.setQueryData(["notifications"], nextNotifications);
			try {
				await onNotificationsDelete();
				toast.success("Notifications deleted");
			} catch (error) {
				queryClient.setQueryData(["notifications"], prevNotifications);
				toast.error(
					error instanceof Error
						? error.message
						: "Notifications deletion failed",
				);
			}
		});
	}, [onNotificationsDelete, queryClient, notifications]);

	const handleNotificationDelete = useCallback(
		(notificationId: Notification["id"]) => {
			startTransition(async () => {
				const prevNotifications = notifications;
				const nextNotifications = prevNotifications.filter(
					(notification) => notification.id !== notificationId,
				);
				queryClient.setQueryData(["notifications"], nextNotifications);
				try {
					await onNotificationDelete(notificationId);
					toast.success("Notification deleted");
				} catch (error) {
					queryClient.setQueryData(["notifications"], prevNotifications);
					toast.error(
						error instanceof Error
							? error.message
							: "Notification deletion failed",
					);
				}
			});
		},
		[onNotificationDelete, queryClient, notifications],
	);

	return (
		<NotificationList
			notifications={notifications}
			onNotificationsDelete={handleNotificationsDelete}
			onNotificationDelete={handleNotificationDelete}
		/>
	);
};
