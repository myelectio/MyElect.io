import {
	IconCancel,
	IconCheck,
	IconPlus,
	IconTrash,
} from "@tabler/icons-react";
import { refresh } from "next/cache";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import {
	deleteEscalationRequest,
	getEscalationRequests,
	getProfile,
	updateEscalationRequest,
} from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";

const toggleRequestStatus = async (
	escalationRequestId: number,
	status: "APPROVED" | "REJECTED",
) => {
	"use server";

	await updateEscalationRequest(
		await getServerApi(),
		`${escalationRequestId}`,
		{ status },
	);
	refresh();
};

const cancelRequest = async (escalationRequestId: number) => {
	"use server";

	await deleteEscalationRequest(await getServerApi(), `${escalationRequestId}`);
	refresh();
};

export const dynamic = "force-dynamic";

export default async function ReviewRequestsPage() {
	const api = await getServerApi();
	const profile = await getProfile(api);
	const escalationRequests = await getEscalationRequests(api);

	return (
		<div className="flex flex-col gap-y-8">
			{/* Heading */}
			<div className="flex flex-col lg:flex-row lg:justify-between gap-4">
				<div>
					<h1 className="text-3xl font-semibold tracking-tight mb-2">
						Role escalation
					</h1>
					<p className="text-sm text-muted-foreground">
						{profile.isSuperAdmin &&
							"Review all role escalation requests submitted by users."}
						{!profile.isSuperAdmin &&
							"View all role escalation requests you submitted."}
					</p>
				</div>
				{!profile.isSuperAdmin && (
					<div>
						<Button
							nativeButton={false}
							render={<Link href="/role-escalation/request" />}
						>
							<IconPlus />
							Request role escalation
						</Button>
					</div>
				)}
			</div>
			{/* Admins */}
			{escalationRequests.length === 0 ? (
				<p className="text-sm text-muted-foreground">No requests made yet.</p>
			) : (
				<div className="overflow-hidden rounded-lg border">
					<Table>
						<TableHeader className="sticky top-0 z-10 bg-muted">
							<TableRow>
								<TableHead>No</TableHead>
								{profile.isSuperAdmin && <TableHead>User</TableHead>}
								<TableHead>Requested Club</TableHead>
								<TableHead>Reason</TableHead>
								<TableHead className="w-px whitespace-nowrap">Action</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody className="**:data-[slot=table-cell]:first:w-8">
							{escalationRequests.map((request, index) => (
								<TableRow key={request.id}>
									<TableCell className="font-medium">{index + 1}</TableCell>
									{profile.isSuperAdmin && (
										<TableCell className="font-medium">
											{request.user &&
												`${request.user.firstName} ${request.user.lastName}`}
										</TableCell>
									)}
									<TableCell>{request.club.name}</TableCell>
									<TableCell>{request.reason}</TableCell>
									<TableCell className="w-px whitespace-nowrap">
										<div className="flex gap-x-2">
											{profile.isSuperAdmin && (
												<>
													<form
														action={toggleRequestStatus.bind(
															undefined,
															request.id,
															"APPROVED",
														)}
													>
														<Button size={"sm"} type="submit">
															Approve
															<IconCheck />
														</Button>
													</form>
													<form
														action={toggleRequestStatus.bind(
															undefined,
															request.id,
															"REJECTED",
														)}
													>
														<Button
															variant="destructive"
															size={"sm"}
															type="submit"
														>
															Reject
															<IconCancel />
														</Button>
													</form>
												</>
											)}
											{!profile.isSuperAdmin && (
												<form
													action={cancelRequest.bind(undefined, request.id)}
												>
													<Button
														variant="destructive"
														size={"sm"}
														type="submit"
													>
														<IconTrash />
														Cancel
													</Button>
												</form>
											)}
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
