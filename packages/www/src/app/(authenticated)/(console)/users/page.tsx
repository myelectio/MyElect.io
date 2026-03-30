import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { IconTrash } from "@tabler/icons-react";
import { accessRequests } from "@/data/access-requests";
import { users } from "@/data/users";
import { clubs } from "@/data/clubs";

export default async function UserManagementPage() {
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
			{accessRequests.length === 0 ? (
				<p className="text-sm text-muted-foreground">No requests made yet.</p>
			) : (
				<div className="overflow-hidden rounded-lg border">
					<Table>
						<TableHeader className="sticky top-0 z-10 bg-muted">
							<TableRow>
								<TableHead>No</TableHead>
								<TableHead>Name</TableHead>
								<TableHead>Email Address</TableHead>
								<TableHead>Club & Role</TableHead>
								<TableHead className="w-px whitespace-nowrap">Action</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody className="**:data-[slot=table-cell]:first:w-8">
							{users.map((user) => (
								<TableRow key={user.id}>
									<TableCell className="font-medium">
										{users.indexOf(user) + 1}
									</TableCell>
									<TableCell className="font-medium">{user.name}</TableCell>
									<TableCell>{user.email}</TableCell>
									<TableCell>
										{(() => {
											const club = clubs.find((c) => c.id === user.clubId);
											return club ? (
												<span className="text-sm">
													<span className="font-medium">{club.shortName}</span>
													<span className="text-muted-foreground">
														{" "}
														· {user.role}
													</span>
												</span>
											) : (
												<span className="text-muted-foreground text-sm">-</span>
											);
										})()}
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
							))}
						</TableBody>
					</Table>
				</div>
			)}
		</div>
	);
}
