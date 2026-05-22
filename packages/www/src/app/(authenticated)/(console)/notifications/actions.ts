"use server";

import type { Notification } from "@myelect.io/client";
import {
	clearNotifications,
	deleteNotification,
	getNotifications,
} from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";

export const getNotificationsAction = async () => {
	try {
		return await getNotifications(await getServerApi());
	} catch (error) {
		if (error instanceof Error) throw { message: error.message };
		throw error;
	}
};

export const deleteNotificationsAction = async () => {
	try {
		await clearNotifications(await getServerApi());
	} catch (error) {
		if (error instanceof Error) throw { message: error.message };
		throw error;
	}
};

export const deleteNotificationAction = async (
	notificationId: Notification["id"],
) => {
	try {
		await deleteNotification(await getServerApi(), `${notificationId}`);
	} catch (error) {
		if (error instanceof Error) throw { message: error.message };
		throw error;
	}
};
