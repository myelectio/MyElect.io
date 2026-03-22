import Link from "next/link";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "./ui/table";

const data = {
	clubs: [
		{
			id: "1",
			organisation: "Computing and Commerce Association",
			role: "Voter",
			joined: "2025",
		},
		{
			id: "2",
			organisation: "Monash Association of Coding",
			role: "Club Admin",
			joined: "2024",
		},
		{
			id: "3",
			organisation: "WIRED",
			role: "Voter",
			joined: "2023",
		},
	],
};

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
					{data.clubs.map((club) => (
						<TableRow key={club.id}>
							<TableCell>
								<Link
									key={club.id}
									href={`/clubs/${club.id}`}
								>
									{club.organisation}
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
