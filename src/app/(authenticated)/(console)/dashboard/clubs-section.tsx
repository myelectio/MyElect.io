import Link from "next/link";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "../../../../components/ui/table";
import { clubs } from "@/data/clubs";

export function ClubsSection() {
	return (
		<>
			<h3 className="text-2xl font-semibold tracking-tight mb-4">Your Clubs</h3>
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
