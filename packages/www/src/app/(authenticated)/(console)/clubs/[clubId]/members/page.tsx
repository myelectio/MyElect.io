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
import { getClub, getClubMemberships } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";

export const dynamic = "force-dynamic";

export default async function ClubMembersPage({
	params,
}: {
	params: Promise<{ clubId: string }>;
}) {
	const { clubId } = await params;
	const api = await getServerApi();

	const [club, members] = await Promise.all([
		getClub(api, clubId),
		getClubMemberships(api, clubId),
	]);
	if (!club) notFound();

	return (
		<div className="flex flex-col gap-y-8">
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-3xl font-semibold tracking-tight mb-2">
						Members
					</h1>
					<p className="text-sm text-muted-foreground">{club.name}</p>
				</div>
				<Button
					nativeButton={false}
					render={<Link href={`/clubs/${clubId}/members/new`} />}
				>
					<IconUserPlus className="size-4 mr-1" /> Add Member
				</Button>
			</div>

			{members.length === 0 ? (
				<p className="text-sm text-muted-foreground">
					No members in this club yet.
				</p>
			) : (
				<div className="flex flex-col gap-y-2">
					{members.map((member) => (
						<Card key={member.user.id}>
							<CardHeader className="flex items-center justify-between">
								<div>
									<CardTitle className="text-base">
										{member.user.firstName} {member.user.lastName}
									</CardTitle>
									<CardDescription>{member.user.email}</CardDescription>
								</div>
								<Badge
									className={
										member.role === "ADMIN"
											? "bg-blue-100 text-blue-700"
											: "bg-gray-100 text-gray-700"
									}
								>
									{member.role ?? "MEMBER"}
								</Badge>
							</CardHeader>
						</Card>
					))}
				</div>
			)}
		</div>
	);
}
