import { ProfileCard } from "@/components/profile-card";
import { DashboardEventCards } from "@/components/dashboard-event-card";
import { Link } from "lucide-react";
import { OrganisationList } from "@/components/organisation-list";

export default function Page() {
	return (
		<>
			<h1 className="text-3xl font-bold px-6 lg:px-8">My Profile</h1>{" "}
			<ProfileCard />
			<h2 className="text-2xl font-bold px-6 lg:px-8">Your Organisations</h2>
			<OrganisationList />
			<div className="flex my-6 border-t p-6 lg:p-8">
				<h1 className="flex-1 text-3xl font-bold">Voting Events</h1>
				<a href="/dashboard/history">
					<text className="flex-1 underline text-end">See History</text>
				</a>
			</div>
			<DashboardEventCards />
		</>
	);
}
