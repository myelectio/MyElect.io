"use client";

import { useState } from "react";
import { ConfirmationButton } from "@/components/confirmation-button";
import { StandardButton } from "@/components/standard-button";
import { TextForm } from "@/components/text-form";
import { TextFormSmall } from "@/components/text-form-small";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function Page() {
	const [positions, setPositions] = useState([
		{ id: 0, name: "", candidateIds: [0] },
	]);

	function updatePositionName(positionId: number, name: string) {
		setPositions((positions) =>
			positions.map((position) => {
				if (position.id !== positionId) return position;

				return {
					...position,
					name,
				};
			}),
		);
	}

	function addPosition() {
		setPositions((positions) => {
			const id = (positions.at(-1) ?? { id: -1 }).id + 1;

			return [...positions, { id, name: "", candidateIds: [0] }];
		});
	}

	function addCandidate(positionId: number) {
		setPositions((positions) =>
			positions.map((position) => {
				if (position.id !== positionId) return position;

				const candidateId = (position.candidateIds.at(-1) ?? -1) + 1;
				return {
					...position,
					candidateIds: [...position.candidateIds, candidateId],
				};
			}),
		);
	}

	function removeCandidate(positionId: number, candidateId: number) {
		setPositions((positions) =>
			positions.map((position) => {
				if (position.id !== positionId) return position;

				return {
					...position,
					candidateIds: position.candidateIds.filter(
						(id) => id !== candidateId,
					),
				};
			}),
		);
	}

	function removePosition(positionId: number) {
		setPositions((positions) =>
			positions.filter((position) => position.id !== positionId),
		);
	}

	return (
		<div>
			<div className="px-4 lg:px-6 ">
				<div className="relative py-2 mb-4">
					<div className="absolute left-0">
						<StandardButton label="Back" link="/dashboard/elections/new" />
					</div>

					<div className="text-center mb-4">
						<h1 className="text-2xl font-bold">Candidate Information</h1>
						<p className="text-muted-foreground mb-4">
							Declare positions and their candidates for this election.
						</p>
					</div>
				</div>
				{positions.map((position, positionIndex) => (
					<div
						key={position.id}
						className="border rounded-lg p-6 my-6 space-y-4 mb-4"
					>
						<div className="flex flex-row items-center justify-between">
							<h2 className="font-semibold">Position {positionIndex + 1}</h2>

							<ConfirmationButton
								label="position"
								clickFunction={() => removePosition(position.id)}
							/>
						</div>

						{/* Position Name */}
						<Field className="max-w-xs mb-4">
							<FieldLabel>Position Name</FieldLabel>
							<Input
								type="text"
								placeholder="e.g. President"
								value={position.name}
								onChange={(e) =>
									updatePositionName(position.id, e.target.value)
								}
							/>
						</Field>

						{/* Candidate Forms */}
						{position.candidateIds.map((candidateId) => (
							<div
								key={candidateId}
								className="border rounded-md p-4 space-y-4 mb-4"
							>
								<div className="flex flex-row items-center justify-between">
									<h3 className="font-medium">Candidate {candidateId + 1}</h3>

									<ConfirmationButton
										label="Candidate"
										clickFunction={() =>
											removeCandidate(position.id, candidateId)
										}
									/>
								</div>

								<div className="flex flex-row gap-4 mb-4">
									<TextFormSmall label="Name" placeholder="e.g. John Doe" />
									<TextFormSmall
										label="Student ID"
										placeholder="e.g. S123456"
									/>
									<TextFormSmall label="Faculty" placeholder="e.g. FIT" />
								</div>

								<TextForm
									label="Candidate Short Bio"
									placeholder="Write details about this candidate..."
								/>
							</div>
						))}

						<div className="flex flex-row items-center justify-between p-2">
							<Button onClick={() => addCandidate(position.id)}>
								+ Add Candidate
							</Button>
						</div>
					</div>
				))}
				<div className="flex flex-row items-center justify-between">
					<Button onClick={addPosition}>+ Add Position</Button>
					<StandardButton link="/dashboard/elections/new/summary" />
				</div>
			</div>
		</div>
	);
}
