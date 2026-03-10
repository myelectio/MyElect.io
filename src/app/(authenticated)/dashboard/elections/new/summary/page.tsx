"use client";

import { BackButton } from "@/components/back-button";
import { Card, CardHeader, CardTitle } from "@firebase-oss/ui-react";
import { useState } from "react";

const mockElection = {
	clubName: "Monash Computing Association",
	eventName: "2026 Executive Election",
	positions: [
		{
			name: "President",
			candidates: [
				{
					name: "John Doe",
					studentId: "S123456",
					faculty: "FIT",
					bio: "Passionate about student engagement and tech innovation.",
				},
				{
					name: "Jane Tan",
					studentId: "S654321",
					faculty: "Business",
					bio: "Focused on improving student opportunities and networking.",
				},
			],
		},
		{
			name: "Treasurer",
			candidates: [
				{
					name: "Alex Lim",
					studentId: "S987654",
					faculty: "Economics",
					bio: "Committed to transparent and efficient budgeting.",
				},
			],
		},
	],
};

export default function Page() {
	const [candidateCount, setCandidateCount] = useState(1);

	return (
		<div className="p-6 mt-10 space-y-6">
			<div className="mb-4">
				<div className="relative py-6 mb-4">
					<div className="absolute left-0">
						<BackButton link="/dashboard/elections/new/candidate" />
					</div>

					<div className="text-center">
						<h1 className="text-2xl font-bold mb-2">Voting Event Summary</h1>
					</div>
				</div>
			</div>

			<div className="grid grid-cols-10 gap-6">
				{/* LEFT SIDE (60%) */}
				<div className="col-span-6 space-y-4">
					<Card>
						<CardHeader>
							<CardTitle>Left Card 1</CardTitle>
						</CardHeader>
					</Card>

					<Card>
						<CardHeader>
							<CardTitle>Left Card 2</CardTitle>
						</CardHeader>
					</Card>
				</div>

				{/* RIGHT SIDE (40%) */}
				<div className="col-span-4 space-y-4">
					<Card>
						<CardHeader>
							<CardTitle>Right Card 1</CardTitle>
						</CardHeader>
					</Card>

					<Card>
						<CardHeader>
							<CardTitle>Right Card 2</CardTitle>
						</CardHeader>
					</Card>
				</div>
			</div>
			{/*
			<div className="flex flex-row gap-6">
				<div className="row-span-6">
					{mockElection.positions.map((position, posIndex) => (
						<div key={posIndex} className="p-4 space-y-3 mb-4">
							<h3 className="font-semibold">{position.name}</h3>

							{position.candidates.map((candidate, cIndex) => (
								<div key={cIndex} className="pl-4">
									<p>
										<strong>{candidate.name}</strong>
									</p>
									<p>Student ID: {candidate.studentId}</p>
									<p>Faculty: {candidate.faculty}</p>
									<p className="text-muted-foreground">{candidate.bio}</p>
								</div>
							))}
						</div>
					))}
				</div>

				<div className="col-span-4 space-y-4">
					<div className="border rounded-md p-4">
						<p>
							<strong>Club:</strong> {mockElection.clubName}
						</p>
					</div>

					<div className="border rounded-md p-4">
						<p>
							<strong>Event:</strong> {mockElection.eventName}
						</p>
					</div>
				</div>
			</div>*/}
		</div>
	);
}
