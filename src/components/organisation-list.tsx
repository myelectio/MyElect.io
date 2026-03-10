import { IconCalendar, IconClock12, IconClockCheck } from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import {
	Card,
	CardAction,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
	HoverCard,
	HoverCardContent,
	HoverCardTrigger,
} from "@/components/ui/hover-card";

import Link from "next/link";

const data = {
	organisations: [
		{
			id: "1",
			organisation: "PPIA Monash University",
			role: "Voter",
			joined: "2025",
		},
		{
			id: "2",
			organisation: "Monash Association of Coding",
			role: "Admin",
			joined: "2024",
		},
		{
			id: "3",
			organisation: "Monash Debate Team",
			role: "Member",
			joined: "2023",
		},
	],
};

export function OrganisationList() {
	return (
		<div className="px-6 lg:px-8">
			<table className="w-full border rounded-lg overflow-hidden">
				<thead className="bg-muted">
					<tr className="text-left">
						<th className="p-3">Organisation</th>
						<th className="p-3">Role</th>
						<th className="p-3">Joined</th>
					</tr>
				</thead>
				<tbody>
					{data.organisations.map((organisation) => (
						<tr key={organisation.id} className="border-t">
							<td className="p-3 font-medium">
								<Link
									key={organisation.id}
									href={`/dashboard/organisations/${organisation.id}`}
								>
									{organisation.organisation}
								</Link>
							</td>
							<td className="p-3">{organisation.role}</td>
							<td className="p-3">{organisation.joined}</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}
