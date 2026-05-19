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

export default async function ClubMembersPage({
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
						<Card key={member.studentId}>
							<CardHeader className="flex flex-row items-center justify-between">
								<div>
									<CardTitle className="text-base">
										Student #{member.studentId}
									</CardTitle>
									<CardDescription>Club ID: {member.clubId}</CardDescription>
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
