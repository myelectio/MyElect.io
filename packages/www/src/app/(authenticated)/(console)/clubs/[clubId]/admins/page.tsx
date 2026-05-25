import { IconUserPlus } from "@tabler/icons-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { getClub, getClubAdmins } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";

export const dynamic = "force-dynamic";

export default async function ClubAdminsPage({
	params,
}: {
	params: Promise<{ clubId: string }>;
}) {
	const { clubId } = await params;
	const api = await getServerApi();

	const [club, admins] = await Promise.all([
		getClub(api, clubId),
		getClubAdmins(api, clubId),
	]);
	if (!club) notFound();

	return (
		<div className="flex flex-col gap-y-8">
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-3xl font-semibold tracking-tight mb-2">Admins</h1>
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
						<Card key={admin.user.id}>
							<CardHeader className="flex items-center justify-between">
								<div>
									<CardTitle className="text-base">
										{admin.user.firstName} {admin.user.lastName}
									</CardTitle>
									<CardDescription>{admin.user.email}</CardDescription>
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
