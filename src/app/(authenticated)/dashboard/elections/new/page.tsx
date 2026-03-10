"use client";

import { BackButton } from "@/components/back-button";
import { ContinueButton } from "@/components/continue-button";
import { TextForm } from "@/components/text-form";
import { TextFormSmall } from "@/components/text-form-small";
import { useState } from "react";

export default function Page() {
	const [candidateCount, setCandidateCount] = useState(1);

	return (
		<div className="">
			<div className="px-6 lg:px-8">
				<div className="relative py-6 mb-4">
					<div className="absolute left-0">
						<BackButton link="/dashboard/admin" />
					</div>

					<div className="text-center">
						<h1 className="text-3xl font-bold mb-2">Create New Voting Event</h1>
						<p className="text-muted-foreground">
							Use the form below to create a new voting event for your
							organisation.
						</p>
					</div>
				</div>

				<h2 className="text-xl font-semibold mb-4">Event Details</h2>

				{/* Basic Info */}
				<div className="flex flex-row gap-4 md:flex-row mb-4">
					<TextFormSmall
						label="Voting Event Name"
						placeholder="e.g. 2026 Executive Election"
					/>
					<TextFormSmall
						label="Club Name"
						placeholder="e.g. Monash Computing Association"
					/>
					{/* <TextFormSmall
						label="Voting Type"
						placeholder="e.g. Single choice / Ranked voting"
					/> */}
				</div>

				{/* Description */}
				<div className="mb-4">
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
				<h2 className="text-xl font-semibold mb-4">Event Rule</h2>

				<TextForm
					label="Eligibility Criteria"
					placeholder="e.g.  - Only current members of the club are eligible to vote.
    	- Voters must have a valid student ID and be enrolled in at least one course at the university."
				/>
			</div>
			<ContinueButton link="/dashboard/elections/new/candidate" />
		</div>
	);
}
