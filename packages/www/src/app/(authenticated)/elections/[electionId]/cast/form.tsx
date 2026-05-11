"use client";

import {
	createContext,
	type PropsWithChildren,
	use,
	useMemo,
	useState,
} from "react";

type Answer = { positionId: number; candidateId: number };

type AnswerContextValue = {
	answers: Answer[];
	setPositionAnswers: (
		positionId: number,
		orderedCandidateIds: number[],
	) => void;
};

const DEFAULT_VALUE: AnswerContextValue = {
	answers: [],
	setPositionAnswers: () => {},
};

const AnswerContext = createContext<AnswerContextValue>(DEFAULT_VALUE);

export const AnswerProvider = ({ children }: PropsWithChildren) => {
	const [answers, setAnswers] = useState<Answer[]>([]);
	const value = useMemo<AnswerContextValue>(
		() => ({
			answers,
			setPositionAnswers: (positionId, orderedCandidateIds) =>
				setAnswers((prev) => [
					...prev.filter((a) => a.positionId !== positionId),
					...orderedCandidateIds.map((candidateId) => ({
						positionId,
						candidateId,
					})),
				]),
		}),
		[answers],
	);

	return (
		<AnswerContext.Provider value={value}>{children}</AnswerContext.Provider>
	);
};

export const useAnswer = () => {
	const value = use(AnswerContext);
	if (value === DEFAULT_VALUE)
		throw new Error("useAnswer must be used within an AnswerProvider.");
	return value;
};
