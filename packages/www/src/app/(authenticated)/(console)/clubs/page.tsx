import { IconEye, IconPlus } from "@tabler/icons-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { getClubs } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";

export default async function ClubManagementPage() {
	const api = await getServerApi();
	const clubs = await getClubs(api);

	return (
		<div className="flex flex-col gap-y-8">
			{/* Heading */}
			<div className="flex items-center justify-between">
				<div>
					<h2 className="text-3xl font-semibold tracking-tight mb-2">
						Club Management
					</h2>
					<p className="text-sm text-muted-foreground">
						Manage clubs and admins.
					</p>
				</div>
			</div>
			{/* Quick Actions */}
			<div className="space-y-4">
				<h3 className="text-xl font-semibold tracking-tight">Quick Actions</h3>
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
					<Card>
						<CardHeader>
							<CardTitle className="text-base">Club Creation</CardTitle>
							<CardDescription>Create a new club.</CardDescription>
						</CardHeader>
						<CardContent className="items-end">
							<Button nativeButton={false} render={<Link href="/clubs/new" />}>
								<IconPlus />
								New Club
							</Button>
						</CardContent>
					</Card>
					<Card>
						<CardHeader>
							<CardTitle className="text-base">Role Escalation Requests</CardTitle>
							<CardDescription>
								Review and approve pending role escalation requests requests.
							</CardDescription>
						</CardHeader>
						<CardContent className="items-end">
							<Button
								nativeButton={false}
								render={<Link href="/requests" />}
							>
								<IconEye />
								View Requests
							</Button>
						</CardContent>
					</Card>
				</div>
			</div>

			{/* Clubs Overview */}
			<div className="space-y-4">
				<div className="flex items-center justify-between">
					<h3 className="text-xl font-semibold tracking-tight">
						Clubs Overview
					</h3>
				</div>
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
					{clubs.map((club) => {
						return (
							<Link key={club.id} href={`/clubs/${club.id}`} className="grid">
								<Card className="hover:bg-muted/50 transition-colors">
									<CardHeader>
										<CardTitle className="text-lg">{club.shortName}</CardTitle>
										<CardDescription>{club.name}</CardDescription>
									</CardHeader>
									<CardContent className="mt-auto gap-4 text-xs">
										<span
											className={`px-2 py-0.5 rounded-full ${
												club.status === "ACTIVE"
													? "bg-green-100 text-green-700"
													: "bg-red-100 text-red-700"
											}`}
										>
											{club.status === "ACTIVE" ? "Active" : "Inactive"}
										</span>
									</CardContent>
								</Card>
							</Link>
						);
					})}
				</div>
			</div>
		</div>
	);
}
