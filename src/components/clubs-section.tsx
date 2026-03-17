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
	organisations: [
		{
			id: "1",
			organisation: "Computing and Commerce Association",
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
			organisation: "WIRED",
			role: "Member",
			joined: "2023",
		},
	],
};

export function ClubsSection() {
	return (
		<>
			<h2 className="text-2xl font-bold mb-2">Your Clubs</h2>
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
						<TableHead>Organisation</TableHead>
						<TableHead>Role</TableHead>
						<TableHead>Joined</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{data.organisations.map((organisation) => (
						<TableRow key={organisation.id}>
							<TableCell>
								<Link
									key={organisation.id}
									href={`/dashboard/organisations/${organisation.id}`}
								>
									{organisation.organisation}
								</Link>
							</TableCell>
							<TableCell>{organisation.role}</TableCell>
							<TableCell>{organisation.joined}</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</div>
	);
}
