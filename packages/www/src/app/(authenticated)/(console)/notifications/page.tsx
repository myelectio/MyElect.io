import { IconTrash } from "@tabler/icons-react";
import { refresh } from "next/cache";
import { ConfirmationDialog } from "@/components/confirmation-dialog";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardAction,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { deleteNotification, getNotifications } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";

const handleDelete = async (notificationId: number) => {
	"use server";
	const api = await getServerApi();
	await deleteNotification(api, `${notificationId}`);

	refresh();
};

const handleDeleteAll = async () => {
	"use server";
	const api = await getServerApi();
	const notifications = await getNotifications(api);
	await Promise.all(
		notifications.map((n) => deleteNotification(api, `${n.id}`)),
	);

	refresh();
};

export default async function NotificationsPage() {
	const api = await getServerApi();
	const notifications = await getNotifications(api);

	return (
		<div className="flex flex-col gap-y-8">
			{/* Heading */}
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-3xl font-semibold tracking-tight mb-2">
						Notifications
					</h1>
					<p className="text-sm text-muted-foreground">
						View all notifications available for you in this system.
					</p>
				</div>
				{notifications.length > 0 && (
					<ConfirmationDialog
						title="Delete all notifications?"
						onConfirm={handleDeleteAll}
					>
						<Button variant="destructive">
							<IconTrash className="size-4" /> Delete all
						</Button>
					</ConfirmationDialog>
				)}
			</div>

			{/* Notifications */}
			{notifications.length === 0 ? (
				<p className="text-sm text-muted-foreground">
					No notifications available.
				</p>
			) : (
				<div className="flex flex-col gap-y-4">
					{notifications.map((notif) => (
						<Card key={notif.id}>
							<CardHeader>
								<CardTitle className="text-base">{notif.title}</CardTitle>
								<CardDescription>
									{new Date(notif.createdAt).toLocaleString("en-AU", {
										dateStyle: "full",
										timeStyle: "medium",
									})}
								</CardDescription>
								<CardAction>
									<form>
										<ConfirmationDialog
											title={`Delete this notification?`}
											onConfirm={handleDelete.bind(undefined, notif.id)}
										>
											<Button size="sm" variant="destructive">
												<IconTrash className="size-4" /> Delete
											</Button>
										</ConfirmationDialog>
									</form>
								</CardAction>
							</CardHeader>
							<CardContent>{notif.body}</CardContent>
						</Card>
					))}
				</div>
			)}
		</div>
	);
}
