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
	addAnswer: (answer: Answer) => void;
	removeAnswer: (answer: Answer) => void;
};

const DEFAULT_VALUE: AnswerContextValue = {
	answers: [],
	addAnswer: () => {},
	removeAnswer: () => {},
};

const AnswerContext = createContext<AnswerContextValue>(DEFAULT_VALUE);

export const AnswerProvider = ({ children }: PropsWithChildren) => {
	const [answers, setAnswers] = useState<Answer[]>([]);
	const value = useMemo<AnswerContextValue>(
		() => ({
			answers,
			addAnswer: (answer) => setAnswers((prev) => [...prev, answer]),
			removeAnswer: (answer) =>
				setAnswers((prev) =>
					prev.filter(
						(a) =>
							a.positionId !== answer.positionId ||
							a.candidateId !== answer.candidateId,
					),
				),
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
