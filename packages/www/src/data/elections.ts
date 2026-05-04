export type Election = (typeof elections)[0];

export const elections = [
	{
		id: "1",
		title: "2026 Executives Election",
		clubId: "1",
		status: "Ongoing",
		startDate: "23 Mar 2026",
		endDate: "29 Mar 2026",
		votingEndsIn: "5 days remaining",
	},
	{
		id: "2",
		title: "2026 Executives Election",
		clubId: "2",
		status: "Ongoing",
		startDate: "23 Mar 2026",
		endDate: "29 Mar 2026",
		votingEndsIn: "5 days remaining",
	},
	{
		id: "3",
		title: "2026 Executives Election",
		clubId: "3",
		status: "Ongoing",
		startDate: "23 Mar 2026",
		endDate: "25 Mar 2026",
		votingEndsIn: "1 day remaining",
	},
	{
		id: "4",
		title: "2026 Executives Election",
		clubId: "4",
		status: "Upcoming",
		startDate: "10 Nov 2026",
		endDate: "15 Nov 2026",
		votingEndsIn: "Not opened yet",
	},
	{
		id: "5",
		title: "2026 Executives Election",
		clubId: "5",
		status: "Upcoming",
		startDate: "1 Dec 2026",
		endDate: "30 Dec 2026",
		votingEndsIn: "Not opened yet",
	},
	{
		id: "6",
		title: "2026 First Year Representatives Election",
		clubId: "1",
		status: "Ongoing",
		startDate: "23 Mar 2026",
		endDate: "29 Mar 2026",
		votingEndsIn: "5 days remaining",
	},
	{
		id: "7",
		title: "2025 Executives Election",
		clubId: "1",
		status: "Closed",
		startDate: "18 Mar 2025",
		endDate: "24 Mar 2025",
		votingEndsIn: "Voting ended",
	},
	{
		id: "8",
		title: "2026 Semester 1 Representatives Election",
		clubId: "2",
		status: "Closed",
		startDate: "12 Feb 2026",
		endDate: "16 Feb 2026",
		votingEndsIn: "Voting ended",
	},
	{
		id: "9",
		title: "2025 Treasurer By-Election",
		clubId: "5",
		status: "Closed",
		startDate: "5 Sep 2025",
		endDate: "8 Sep 2025",
		votingEndsIn: "Voting ended",
	},
];

export function hasElectionEnded(
	election: Election,
	referenceDate = new Date(),
) {
	const status = election.status.toLowerCase();
	if (status === "closed" || status === "ended" || status === "completed") {
		return true;
	}

	const endDate = new Date(election.endDate);
	if (Number.isNaN(endDate.getTime())) {
		return false;
	}

	return endDate < referenceDate;
}
