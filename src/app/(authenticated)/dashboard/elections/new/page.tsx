"use client";

import { ContinueButton } from "@/components/continue-button";
import { TextForm } from "@/components/text-form";
import { TextFormSmall } from "@/components/text-form-small";
import { useState } from "react";

export default function Page() {
	const [candidateCount, setCandidateCount] = useState(1);

	return (
		<div className="">
			<div className="px-6 lg:px-8">
				<h1 className="text-3xl font-bold">Create New Voting Event</h1>
				<p className="text-muted-foreground">
					Use the form below to create a new voting event for your organisation.
				</p>
			</div>

			{/* Event Details */}
			<div className="p-6 lg:p-8">
				<h2 className="text-xl font-semibold ">Event Details</h2>

				{/* Basic Info */}
				<div className="flex flex-row gap-4 md:flex-row">
					<TextFormSmall
						label="Club Name"
						placeholder="e.g. Monash Computing Association"
					/>
					<TextFormSmall
						label="Voting Event Name"
						placeholder="e.g. 2026 Executive Election"
					/>
					{/* <TextFormSmall
						label="Voting Type"
						placeholder="e.g. Single choice / Ranked voting"
					/> */}
				</div>

				{/* Description */}
				<div>
					<TextForm
						label="Event Description"
						placeholder="Write details about this voting event..."
					/>
				</div>

				{/* Event Timing */}
				<div className="flex flex-row gap-4 md:flex-row">
					<TextFormSmall label="Start Date" placeholder="YYYY-MM-DD HH:MM" />

					<TextFormSmall label="End Date" placeholder="YYYY-MM-DD HH:MM" />

					<TextFormSmall
						label="Result Announcement"
						placeholder="YYYY-MM-DD HH:MM"
					/>
				</div>
			</div>

			{/* Event Rule */}
			<div className="p-6 lg:p-8">
				<h2 className="text-xl font-semibold ">Event Rule</h2>

				<TextForm
					label="Eligibility Criteria"
					placeholder="e.g. 
    - Only current members of the club are eligible to vote.
    - Voters must have a valid student ID and be enrolled in at least one course at the university."
				/>

				<TextForm
					label="Voting Rules"
					placeholder="e.g. 
    - Votes cannot be changed after submission.
    - Each position allows one selection."
				/>
			</div>
			<ContinueButton link="/dashboard/elections/new/candidate" />
		</div>
	);
}
