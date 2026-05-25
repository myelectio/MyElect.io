"use client";

import type { ElectionPositionId, UserId } from "@myelect.io/client";
import {
	createContext,
	type PropsWithChildren,
	use,
	useEffect,
	useMemo,
	useState,
} from "react";

const ANSWERS_KEY = "myelectio:answers";

type Answer = { positionId: ElectionPositionId; candidateId: UserId };

type AnswerContextValue = {
	answers: Answer[];
	setPositionAnswers: (
		positionId: ElectionPositionId,
		orderedCandidateIds: UserId[],
	) => void;
	deletePositionAnswers: (positionId: ElectionPositionId) => void;
};

const DEFAULT_VALUE: AnswerContextValue = {
	answers: [],
	setPositionAnswers: () => {},
	deletePositionAnswers: () => {},
};

const AnswerContext = createContext<AnswerContextValue>(DEFAULT_VALUE);

export const AnswerProvider = ({ children }: PropsWithChildren) => {
	const [answers, setAnswers] = useState<Answer[]>([]);
	const value = useMemo<AnswerContextValue>(
		() => ({
			answers,
			setPositionAnswers: (positionId, orderedCandidateIds) =>
				setAnswers((prev) => {
					const newAnswers = [
						...prev.filter((a) => a.positionId !== positionId),
						...orderedCandidateIds.map((candidateId) => ({
							positionId,
							candidateId,
						})),
					];
					localStorage.setItem(ANSWERS_KEY, JSON.stringify(newAnswers));
					return newAnswers;
				}),
			deletePositionAnswers: (positionId) =>
				setAnswers((prev) => {
					const newAnswers = prev.filter((a) => a.positionId !== positionId);
					localStorage.setItem(ANSWERS_KEY, JSON.stringify(newAnswers));
					return newAnswers;
				}),
		}),
		[answers],
	);
	useEffect(() => {
		let answersRaw: unknown;
		try {
			answersRaw = JSON.parse(localStorage.getItem(ANSWERS_KEY) ?? "[]");
		} catch {
			return;
		}
		if (!Array.isArray(answersRaw)) return;
		const answers = answersRaw
			.map((answerRaw: unknown) =>
				answerRaw &&
				typeof answerRaw === "object" &&
				"positionId" in answerRaw &&
				typeof answerRaw.positionId === "number" &&
				"candidateId" in answerRaw &&
				typeof answerRaw.candidateId === "number"
					? answerRaw
					: undefined,
			)
			.filter(Boolean) as Answer[];
		setAnswers(answers);
	}, []);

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
