import { IconUserPlus } from "@tabler/icons-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardHeader,
	CardTitle,
	CardDescription,
} from "@/components/ui/card";
import getApi from "@/lib/api/server";

export default async function ClubAdminsPage({
	params,
}: {
	params: Promise<{ clubId: string }>;
}) {
	const { clubId } = await params;
	const api = await getApi();

	const [club, members] = await Promise.all([
		api.clubs.getClub({ clubId: Number(clubId) }),
		api.clubs.getClubMemberships({ clubId: Number(clubId) }),
	]);

	const admins = members.filter((m) => m.role === "ADMIN");

	return (
		<div className="flex flex-col gap-y-8">
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-3xl font-semibold tracking-tight mb-2">
						Admins
					</h1>
					<p className="text-sm text-muted-foreground">{club.name}</p>
				</div>
				<Button
					nativeButton={false}
					render={<Link href={`/clubs/${clubId}/admins/new`} />}
				>
					<IconUserPlus className="size-4 mr-1" /> Add Admin
				</Button>
			</div>

			{admins.length === 0 ? (
				<p className="text-sm text-muted-foreground">
					No admins assigned to this club yet.
				</p>
			) : (
				<div className="flex flex-col gap-y-2">
					{admins.map((admin) => (
						<Card key={admin.studentId}>
							<CardHeader className="flex flex-row items-center justify-between">
								<div>
									<CardTitle className="text-base">
										Student #{admin.studentId}
									</CardTitle>
									<CardDescription>Club ID: {admin.clubId}</CardDescription>
								</div>
								<Badge className="bg-blue-100 text-blue-700">ADMIN</Badge>
							</CardHeader>
						</Card>
					))}
				</div>
			)}
		</div>
	);
}
