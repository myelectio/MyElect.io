import {
	IconEdit,
	IconUser,
	IconUserOff,
	IconUserPlus,
} from "@tabler/icons-react";
import { refresh } from "next/cache";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import getServerApi from "@/lib/api/server";

const toggleClubStatus = async (
	clubId: number,
	status: "ACTIVE" | "INACTIVE",
) => {
	"use server";

	const api = await getServerApi();
	await api.clubs[":clubId"].$patch({
		param: {
			clubId: `${clubId}`,
		},
		json: {
			status,
		},
	});

	refresh();
};

export default async function SuperAdminClubPage({
	params,
}: PageProps<"/clubs/[clubId]">) {
	const { clubId } = await params;
	const api = await getServerApi();
	const club = await api.clubs[":clubId"]
		.$get({ param: { clubId: clubId } })
		.then((response) =>
			response.status === 200 ? response.json() : notFound(),
		);

	const clubAdmins = await api.clubs[":clubId"].members
		.$get({ param: { clubId: clubId } })
		.then((response) => response.json())
		.then(({ data }) => data.filter((member) => member.role === "ADMIN"));

	const handleActivate = toggleClubStatus.bind(
		undefined,
		parseInt(clubId, 10),
		"ACTIVE",
	);
	const handleDeactivate = toggleClubStatus.bind(
		undefined,
		parseInt(clubId, 10),
		"INACTIVE",
	);

	return (
		<div className="flex flex-col gap-y-8">
			{/* Heading */}
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-3xl font-semibold tracking-tight mb-2">
						{club.shortName}
					</h1>
					<p className="text-sm text-muted-foreground">{club.name}</p>
				</div>
				<div className="flex gap-2">
					<Button
						variant="outline"
						nativeButton={false}
						render={<Link href={`/clubs/${clubId}/edit`} />}
					>
						<IconEdit className="size-4 mr-1" /> Edit Club
					</Button>
					{club.status === "ACTIVE" ? (
						<form action={handleDeactivate}>
							<Button type="submit" variant="destructive">
								<IconUserOff className="size-4 mr-1" />
								Deactivate
							</Button>
						</form>
					) : (
						<form action={handleActivate}>
							<Button type="submit" variant="destructive">
								<IconUser className="size-4 mr-1" />
								Activate
							</Button>
						</form>
					)}
				</div>
			</div>

			{/* Club Info */}
			<div className="flex flex-col gap-y-4">
				<h3 className="text-xl font-semibold tracking-tight">Club Details</h3>
				<Card>
					<CardContent className="space-y-2">
						<div className="flex gap-2">
							<span className="font-medium w-32">Full Name</span>
							<span>{club.name}</span>
						</div>
						<div className="flex gap-2">
							<span className="font-medium w-32">Short Name</span>
							<span>{club.shortName}</span>
						</div>
						<div className="flex gap-2">
							<span className="font-medium w-32">Status</span>
							<Badge
								className={
									club.status === "ACTIVE"
										? "bg-green-100 text-green-700"
										: "bg-red-100 text-red-700"
								}
							>
								{club.status === "ACTIVE" ? "Active" : "Inactive"}
							</Badge>
						</div>
					</CardContent>
				</Card>
			</div>

			{/* Admins */}
			<div className="flex flex-col gap-y-4">
				<div className="flex items-center justify-between">
					<h3 className="text-xl font-semibold tracking-tight">Club Admins</h3>
					<Button
						nativeButton={false}
						render={<Link href={`/clubs/${clubId}/admins/new`} />}
					>
						<IconUserPlus className="size-4 mr-1" /> Add Admin
					</Button>
				</div>

				{!clubAdmins.length ? (
					<p className="text-sm text-muted-foreground">
						No admins assigned to this club yet.
					</p>
				) : (
					<div className="flex flex-col gap-y-2">
						{clubAdmins.map((admin) => (
							<Card key={admin.user.email}>
								<CardHeader className="flex flex-row items-center justify-between">
									<div>
										<CardTitle className="text-base">
											{admin.user.firstName} {admin.user.lastName}
										</CardTitle>
										<CardDescription>{admin.user.email}</CardDescription>
									</div>
									<div className="flex items-center gap-2">
										<Badge variant="outline">{admin.role}</Badge>
										<Button variant="destructive">
											<IconUserOff className="size-4" />
										</Button>
									</div>
								</CardHeader>
							</Card>
						))}
					</div>
				)}
			</div>
		</div>
	);
}
