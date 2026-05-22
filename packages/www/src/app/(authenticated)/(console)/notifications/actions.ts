"use server";

import type { Notification } from "@myelect.io/client";
import { clearNotifications, deleteNotification } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";

export const deleteNotificationsAction = async () =>
	void (await clearNotifications(await getServerApi()));

export const deleteNotificationAction = async (
	notificationId: Notification["id"],
) => void (await deleteNotification(await getServerApi(), `${notificationId}`));
