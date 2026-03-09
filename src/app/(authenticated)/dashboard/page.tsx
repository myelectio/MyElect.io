import { ProfileCard } from "@/components/profile-card";
import { ScrollableCards } from "@/components/scrollable-cards";

export default function Page() {
	return (
		<>
			<h1 className="text-3xl font-bold px-6 lg:px-8">My Profile</h1>{" "}
			<ProfileCard />
			<h2 className="text-2xl font-bold px-6 lg:px-8">Your Organisations</h2>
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
						<tr className="border-t">
							<td className="p-3 font-medium">PPIA Monash University</td>
							<td className="p-3">Voter</td>
							<td className="p-3">2025</td>
						</tr>

						<tr className="border-t">
							<td className="p-3 font-medium">Monash Association of Coding</td>
							<td className="p-3">Admin</td>
							<td className="p-3">2024</td>
						</tr>
					</tbody>
				</table>
			</div>
			<h1 className="text-3xl font-bold px-6 lg:px-8">Voting Events</h1>{" "}
			<ScrollableCards />
		</>
	);
}
