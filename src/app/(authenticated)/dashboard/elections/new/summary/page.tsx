"use client";

import { StandardButton } from "@/components/standard-button";
import { ProfileSmallCard } from "@/components/profile-small-card";

const candidateDetail = [
	{
		position: "President",
		candidates: [
			{
				items: [
					{ label: "Name", value: "John Doe" },
					{ label: "Student ID", value: "S123456" },
					{ label: "Faculty", value: "FIT" },
					{
						label: "Bio",
						value: "Passionate about student engagement and tech innovation.",
					},
				],
			},
			{
				items: [
					{ label: "Name", value: "Jane Tan" },
					{ label: "Student ID", value: "S654321" },
					{ label: "Faculty", value: "Business" },
					{
						label: "Bio",
						value: "Focused on improving student opportunities and networking.",
					},
				],
			},
		],
	},
	{
		position: "Treasurer",
		candidates: [
			{
				items: [
					{ label: "Name", value: "John Doe" },
					{ label: "Student ID", value: "S123456" },
					{ label: "Faculty", value: "FIT" },
					{
						label: "Bio",
						value: "Passionate about student engagement and tech innovation.",
					},
				],
			},
			{
				items: [
					{ label: "Name", value: "Jane Tan" },
					{ label: "Student ID", value: "S654321" },
					{ label: "Faculty", value: "Business" },
					{
						label: "Bio",
						value: "Focused on improving student opportunities and networking.",
					},
				],
			},
		],
	},
];

const eventDetail = [
	{
		items: [
			{ label: "Club Name", value: "Monash Computing Association" },
			{ label: "Event Name", value: "2026 Executive Election" },
		],
	},
];

export default function Page() {
	return (
		<div className="px-4 lg:px-6">
			<div className="relative py-2 mb-4">
				<div className="relative py-6 mb-4">
					<div className="absolute left-0">
						<StandardButton
							label="Back"
							link="/dashboard/elections/new/candidate"
						/>
					</div>

					<div className="text-center">
						<h1 className="text-2xl font-bold mb-2">Voting Event Summary</h1>
					</div>
				</div>
			</div>

			<div className="grid grid-cols-10 gap-4">
				<div className="col-span-4 space-y-4">
					<div className="flex flex-row justify-between">
						<h3 className="text-xl font-semibold px-2">Event Detail</h3>
						<StandardButton
							label="Edit Event Detail"
							link="/dashboard/elections/new"
						/>
					</div>
					<ProfileSmallCard data={eventDetail} />
				</div>
				<div className="col-span-6 space-y-4 mb-4">
					{candidateDetail.map((data, posIndex) => (
						<div key={posIndex}>
							<h3 className="text-xl font-semibold px-2 mb-4">
								{data.position}
							</h3>

							<ProfileSmallCard data={data.candidates} />
							{/* {candidate.items.map((item, cIndex) => (
								<div key={cIndex} className="pl-4">
									<p>
										<strong>{candidate.name}</strong>
									</p>
									<p>Student ID: {candidate.studentId}</p>
									<p>Faculty: {candidate.faculty}</p>
									<p className="text-muted-foreground">{candidate.bio}</p>
								</div>
							))} */}
						</div>
					))}
				</div>
			</div>

			<StandardButton label="Save" link="/dashboard/admin" />
		</div>
	);
}
