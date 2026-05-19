import { connection } from "next/server";
import { shuffle } from "@/lib/utils";
import {
	CandidateSelection,
	type CandidateSelectionProps,
} from "./candidate-selection";

export default async (props: CandidateSelectionProps) => {
	await connection();
	const candidates = shuffle(props.candidates);
	return <CandidateSelection {...props} candidates={candidates} />;
};
