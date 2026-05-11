"use client";

import type { ElectionCandidate, ElectionPosition } from "@myelect.io/client";
import { useMemo } from "react";
import { Accordion } from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import {
	Field,
	FieldContent,
	FieldDescription,
	FieldLabel,
	FieldTitle,
} from "@/components/ui/field";
import { useAnswer } from "../../form";

type Props = {
	position: ElectionPosition;
	candidates: ElectionCandidate[];
};

export default ({ position, candidates }: Props) => {
	const { answers, addAnswer, removeAnswer } = useAnswer();

	const [selectedCandidates, unselectedCandidates] = useMemo(() => {
		const selectedCandidates = answers
			.filter((answer) => answer.positionId === position.id)
			.flatMap((answer) =>
				candidates.filter(
					(candidate) => candidate.userId === answer.candidateId,
				),
			);
		const unselectedCandidates = candidates.filter(
			(candidate) => !selectedCandidates.includes(candidate),
		);
		return [selectedCandidates, unselectedCandidates];
	}, [candidates, answers, position.id]);

	return (
		<Accordion>
			{selectedCandidates.map((candidate) => (
				<FieldLabel key={candidate.userId}>
					<Field orientation="horizontal">
						<Checkbox
							name={`candidate-${candidate.userId}`}
							defaultChecked={true}
							onCheckedChange={(checked) =>
								!checked &&
								removeAnswer({
									positionId: position.id,
									candidateId: candidate.userId,
								})
							}
						/>
						<FieldContent>
							<FieldTitle>{candidate.userId}</FieldTitle>
							<FieldDescription>{candidate.manifesto}</FieldDescription>
						</FieldContent>
					</Field>
				</FieldLabel>
			))}
			{unselectedCandidates.map((candidate) => (
				<FieldLabel key={candidate.userId}>
					<Field orientation="horizontal">
						<Checkbox
							name={`candidate-${candidate.userId}`}
							defaultChecked={false}
							onCheckedChange={(checked) =>
								checked &&
								addAnswer({
									positionId: position.id,
									candidateId: candidate.userId,
								})
							}
						/>
						<FieldContent>
							<FieldTitle>{candidate.userId}</FieldTitle>
							<FieldDescription>{candidate.manifesto}</FieldDescription>
						</FieldContent>
					</Field>
				</FieldLabel>
			))}
		</Accordion>
	);
};
