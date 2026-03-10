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
import Link from "next/link";

const data = {
	events: [
		{
			id: "12345",
			title: "Student Council Election 2026",
			description: "University",
			status: "Ongoing",
			startDate: "10 March 2026",
			endDate: "15 May 2026",
			votingEndsIn: "3 days",
		},
	],
};

export function VotingInfoCard() {
	return (
		<div className="p-4 lg:p-6">
			<div className=" gap-4">
				<Card className="@container/card w-full">
					<CardHeader>
						{/* <CardTitle className="text-xl font-semibold tabular-nums @[250px]/card:text-2xl">
							Infoo
						</CardTitle> */}
						<CardDescription className="p-3">
							<div>
								<h3 className="font-semibold">Voting Eligibility</h3>
								<ul className="list-disc ml-5">
									<li>Only registered members of the organisation can vote.</li>
									<li>Each eligible voter can vote only once per election.</li>
									<li>
										Voters must be currently active members during the election
										period.
									</li>
								</ul>
							</div>
							<br />
							<div>
								<h3 className="font-semibold">Voting Period</h3>
								<p>10 March 2026 – 15 May 2026</p>
							</div>
							<br />

							<div>
								<h3 className="font-semibold">Voting Rules</h3>
								<ul className="list-disc ml-5">
									<li>Each voter may vote once.</li>
									<li>Votes cannot be changed after submission.</li>
									<li>Each position allows one selection.</li>
								</ul>
							</div>
							<br />

							<div>
								<h3 className="font-semibold">Privacy</h3>
								<ul className="list-disc ml-5">
									<li>Each voter may vote once.</li>
									<li>Votes cannot be changed after submission.</li>
									<li>Each position allows one selection.</li>
								</ul>
							</div>
						</CardDescription>
					</CardHeader>
				</Card>
			</div>
		</div>
	);
}
