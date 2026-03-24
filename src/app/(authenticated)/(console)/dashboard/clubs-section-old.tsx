import Link from "next/link";
import type { clubs } from "@/data/clubs";
import type { memberships } from "@/data/memberships";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "../../../../components/ui/table";

type Membership = (typeof memberships)[0] & { club: (typeof clubs)[0] };

export function ClubsSectionOld({ memberships }: { memberships: Membership[] }) {
	return (
		<div>
			<div className="mb-4">
				<h3 className="text-2xl font-semibold tracking-tight mb-2">
					Your Clubs
				</h3>
				<p className="text-sm text-muted-foreground">
					See all clubs that you are registered in.
				</p>
			</div>
			<ClubsTable memberships={memberships} />
		</div>
	);
}

function ClubsTable({ memberships }: { memberships: Membership[] }) {
	return (
		<div className="rounded-md border">
			<Table>
				<TableHeader>
					<TableRow>
						<TableHead>Club</TableHead>
						<TableHead>Role</TableHead>
						<TableHead>Joined</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{memberships.map((membership) => (
						<TableRow key={membership.clubId}>
							<TableCell>
								<Link
									key={membership.clubId}
									href={`/clubs/${membership.clubId}`}
								>
									{membership.club.name}
								</Link>
							</TableCell>
							<TableCell>{membership.role}</TableCell>
							<TableCell>{membership.joined}</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</div>
	);
}
