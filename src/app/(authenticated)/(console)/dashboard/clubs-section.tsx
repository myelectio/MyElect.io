import Link from "next/link";
import { clubs } from "@/data/clubs";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "../../../../components/ui/table";

export function ClubsSection() {
	return (
		<>
			<div className="mb-4">
				<h3 className="text-3xl font-semibold tracking-tight mb-2">
					Your Clubs
				</h3>
				<p className="text-sm text-muted-foreground">
					See all clubs that you are registered in.
				</p>
			</div>
			<ClubsTable />
		</>
	);
}

function ClubsTable() {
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
					{clubs.map((club) => (
						<TableRow key={club.id}>
							<TableCell>
								<Link key={club.id} href={`/clubs/${club.id}`}>
									{club.name}
								</Link>
							</TableCell>
							<TableCell>{club.role}</TableCell>
							<TableCell>{club.joined}</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</div>
	);
}
