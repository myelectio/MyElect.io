import { getNotifications } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import {
	deleteNotificationAction,
	deleteNotificationsAction,
	getNotificationsAction,
} from "./actions";
import NotificationsPage from "./client-page";

export const dynamic = "force-dynamic";

export default async () => {
	const api = await getServerApi();
	const notifications = await getNotifications(api);

	return (
		<NotificationsPage
			fetchNotifications={getNotificationsAction}
			initialNotifications={notifications}
			onNotificationsDelete={deleteNotificationsAction}
			onNotificationDelete={deleteNotificationAction}
		/>
	);
};
