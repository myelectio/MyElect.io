import { IconTrash } from "@tabler/icons-react";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { getProfile, getUsers } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";

export default async function UserManagementPage() {
	const api = await getServerApi();
	const profile = await getProfile(api);
	if (!profile.isSuperAdmin) redirect("/dashboard");

	const users = await getUsers(api);

	return (
		<div className="flex flex-col gap-y-8">
			{/* Heading */}
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-3xl font-semibold tracking-tight mb-2">
						User Management
					</h1>
					<p className="text-sm text-muted-foreground">
						Manage all users in this system.
					</p>
				</div>
			</div>

			{/* Users */}
			{users.length === 0 ? (
				<p className="text-sm text-muted-foreground">No users available.</p>
			) : (
				<div className="overflow-hidden rounded-lg border">
					<Table>
						<TableHeader className="sticky top-0 z-10 bg-muted">
							<TableRow>
								<TableHead>No</TableHead>
								<TableHead>Name</TableHead>
								<TableHead>Email Address</TableHead>
								<TableHead>Club and Role</TableHead>
								<TableHead className="w-px whitespace-nowrap">Action</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody className="**:data-[slot=table-cell]:first:w-8">
							{users.map((user) => {
								return (
									<TableRow key={user.id}>
										<TableCell className="font-medium">
											{users.indexOf(user) + 1}
										</TableCell>
										<TableCell className="font-medium">
											{user.firstName} {user.lastName}
										</TableCell>
										<TableCell>{user.email}</TableCell>
										<TableCell>
											{!user.clubMemberships.length ? (
												<span className="text-muted-foreground text-sm">-</span>
											) : (
												<div className="flex flex-col gap-y-0.5">
													{user.clubMemberships.map((entry) => {
														return (
															<span
																key={`${entry.club.id}-${entry.role}`}
																className="text-sm"
															>
																<span className="font-medium">
																	{entry.club.shortName}
																</span>
																<span className="text-muted-foreground">
																	{" "}
																	· {entry.role}
																</span>
															</span>
														);
													})}
												</div>
											)}
										</TableCell>
										<TableCell className="w-px whitespace-nowrap">
											<div className="flex gap-x-2">
												<Button variant="destructive" size={"sm"}>
													Delete
													<IconTrash />
												</Button>
											</div>
										</TableCell>
									</TableRow>
								);
							})}
						</TableBody>
					</Table>
				</div>
			)}
		</div>
	);
}
