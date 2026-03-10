"use client";

import { TextForm } from "@/components/text-form";
import { TextFormSmall } from "@/components/text-form-small";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { ContinueButton } from "@/components/continue-button";

export default function Page() {
	const [positions, setPositions] = useState([{ name: "", candidateCount: 1 }]);

	function updatePositionName(index: number, value: string) {
		const updated = [...positions];
		updated[index].name = value;
		setPositions(updated);
	}

	function updateCandidateCount(index: number, value: number) {
		const updated = [...positions];
		updated[index].candidateCount = value;
		setPositions(updated);
	}

	function addPosition() {
		setPositions([...positions, { name: "", candidateCount: 1 }]);
	}

	function removePosition(index: number) {
		const updated = positions.filter((_, i) => i !== index);
		setPositions(updated);
	}

	return (
		<div>
			<div className="p-6 lg:p-8 ">
				<h1 className="text-xl font-bold">Candidate Information</h1>
				<p className="text-muted-foreground mb-4">
					Declare positions and their candidates for this election.
				</p>

				{positions.map((position, posIndex) => (
					<div
						key={posIndex}
						className="border rounded-lg p-6 my-6 space-y-4 mb-4"
					>
						<div className="flex flex-row items-center justify-between">
							<h2 className="font-semibold">Position {posIndex + 1}</h2>

							<Button
								variant="destructive"
								size="sm"
								onClick={() => removePosition(posIndex)}
							>
								Remove
							</Button>
						</div>

						{/* Position Name */}
						<Field className="max-w-xs">
							<FieldLabel>Position Name</FieldLabel>
							<Input
								type="text"
								placeholder="e.g. President"
								value={position.name}
								onChange={(e) => updatePositionName(posIndex, e.target.value)}
							/>
						</Field>

						{/* Number of Candidates */}
						<Field className="max-w-xs py-2">
							<FieldLabel>Number of Candidates</FieldLabel>
							<Input
								type="number"
								min={1}
								value={position.candidateCount}
								onChange={(e) =>
									updateCandidateCount(posIndex, Number(e.target.value))
								}
							/>
						</Field>

						{/* Candidate Forms */}
						{Array.from({ length: position.candidateCount }).map(
							(_, candidateIndex) => (
								<div
									key={candidateIndex}
									className="border rounded-md p-4 space-y-4"
								>
									<h3 className="font-medium">
										Candidate {candidateIndex + 1}
									</h3>

									<div className="flex flex-row gap-4">
										<TextFormSmall
											label="Candidate Name"
											placeholder="e.g. John Doe"
										/>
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
					</div>
				))}
				<div className="flex flex-row items-center justify-between">
					<Button onClick={addPosition}>+ Add Another Position</Button>
					<ContinueButton link="/dashboard/elections/new/preview" />
				</div>
			</div>
		</div>
	);
}
