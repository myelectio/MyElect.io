"use client";

import { TextForm } from "@/components/text-form";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { StandardButton } from "@/components/standard-button";
import { TextFormSmall } from "@/components/text-form-small";
import { ConfirmationButton } from "@/components/confirmation-button";

export default function Page() {
	const [positions, setPositions] = useState([{ name: "", candidateCount: 0 }]);

	function updatePositionName(index: number, value: string) {
		const updated = [...positions];
		updated[index].name = value;
		setPositions(updated);
	}

	function addPosition() {
		setPositions([...positions, { name: "", candidateCount: 1 }]);
	}

	function addCandidate(posIndex: number) {
		const updated = [...positions];
		updated[posIndex].candidateCount += 1;
		setPositions(updated);
	}

	function removeCandidate(posIndex: number, candidateIndex: number) {
		const updated = [...positions];

		if (updated[posIndex].candidateCount > 0) {
			updated[posIndex].candidateCount -= 1;
		}

		setPositions(updated);
	}

	function removePosition(index: number) {
		const updated = positions.filter((_, i) => i !== index);
		setPositions(updated);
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
				{positions.map((position, posIndex) => (
					<div
						key={posIndex}
						className="border rounded-lg p-6 my-6 space-y-4 mb-4"
					>
						<div className="flex flex-row items-center justify-between">
							<h2 className="font-semibold">Position {posIndex + 1}</h2>

							<ConfirmationButton
								label="position"
								clickFunction={() => removePosition(posIndex)}
							/>
						</div>

						{/* Position Name */}
						<Field className="max-w-xs mb-4">
							<FieldLabel>Position Name</FieldLabel>
							<Input
								type="text"
								placeholder="e.g. President"
								value={position.name}
								onChange={(e) => updatePositionName(posIndex, e.target.value)}
							/>
						</Field>

						{/* Candidate Forms */}
						{Array.from({ length: position.candidateCount }).map(
							(_, candidateIndex) => (
								<div
									key={candidateIndex}
									className="border rounded-md p-4 space-y-4 mb-4"
								>
									<div className="flex flex-row items-center justify-between">
										<h3 className="font-medium">
											Candidate {candidateIndex + 1}
										</h3>

										<ConfirmationButton
											label="Candidate"
											clickFunction={() =>
												removeCandidate(posIndex, candidateIndex)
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
							),
						)}

						<div className="flex flex-row items-center justify-between p-2">
							<Button onClick={() => addCandidate(posIndex)}>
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
