import { getNotifications } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { deleteNotificationAction, deleteNotificationsAction } from "./actions";
import NotificationsPage from "./client-page";

export default async () => {
	const api = await getServerApi();
	const notifications = await getNotifications(api);

	return (
		<NotificationsPage
			initialNotifications={notifications}
			onNotificationsDelete={deleteNotificationsAction}
			onNotificationDelete={deleteNotificationAction}
		/>
	);
};
