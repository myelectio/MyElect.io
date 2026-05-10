import { IconCancel, IconCheck } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { accessRequests } from "@/data/access-requests";
import { users } from "@/data/users";
import getServerApi from "@/lib/api/server";
import { notFound } from "next/navigation";

export default async function ReviewRequestsPage() {
	const api = await getServerApi();
	const clubs = await api.clubs
		.$get()
		.then((response) =>
			response.status === 200 ? response.json() : notFound(),
		);
	return (
		<div className="flex flex-col gap-y-8">
			{/* Heading */}
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-3xl font-semibold tracking-tight mb-2">
						Review Access Requests
					</h1>
					<p className="text-sm text-muted-foreground">
						Review the request from the user seeking Club Admin access.
					</p>
				</div>
			</div>

			{/* Admins */}
			{accessRequests.length === 0 ? (
				<p className="text-sm text-muted-foreground">No requests made yet.</p>
			) : (
				<div className="overflow-hidden rounded-lg border">
					<Table>
						<TableHeader className="sticky top-0 z-10 bg-muted">
							<TableRow>
								<TableHead>No</TableHead>
								<TableHead>User</TableHead>
								<TableHead>Requested Club</TableHead>
								<TableHead className="w-px whitespace-nowrap">Action</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody className="**:data-[slot=table-cell]:first:w-8">
							{accessRequests.map((request) => (
								<TableRow key={request.id}>
									<TableCell className="font-medium">
										{accessRequests.indexOf(request) + 1}
									</TableCell>
									<TableCell className="font-medium">
										{users.find((u) => u.id === request.userId)?.name ??
											request.userId}
									</TableCell>
									<TableCell>
										{clubs.find((c) => `${c.id}` === request.clubId)?.name ??
											request.clubId}
									</TableCell>
									<TableCell className="w-px whitespace-nowrap">
										<div className="flex gap-x-2">
											<Button size={"sm"}>
												Approve
												<IconCheck />
											</Button>
											<Button variant="destructive" size={"sm"}>
												Reject
												<IconCancel />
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
