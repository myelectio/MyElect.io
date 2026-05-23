"use client";

import type {
	ElectionCandidateWithId,
	ElectionResult,
} from "@myelect.io/client";
import { useState } from "react";
import {
	Pagination,
	PaginationButton,
	PaginationContent,
	PaginationItem,
	PaginationNextButton,
	PaginationPreviousButton,
} from "@/components/ui/pagination";
import PreferentialRoundDetail from "./preferential-round-detail";

type Props = {
	rounds: ElectionResult["rounds"];
	candidates: ElectionCandidateWithId[];
};

export default ({ rounds, candidates }: Props) => {
	const [currentIndex, setCurrentIndex] = useState(0);

	return (
		<>
			<div className="flex items-center">
				Rounds
				<Pagination className="me-0 w-fit">
					<PaginationContent>
						<PaginationItem>
							<PaginationPreviousButton onClick={() => setCurrentIndex(0)} />
						</PaginationItem>
						{rounds.map((round, index) => (
							<PaginationItem key={round.id}>
								<PaginationButton
									isActive={index === currentIndex}
									onClick={() => setCurrentIndex(index)}
								>
									{round.roundNumber}
								</PaginationButton>
							</PaginationItem>
						))}
						<PaginationItem>
							<PaginationNextButton
								onClick={() => setCurrentIndex(rounds.length - 1)}
							/>
						</PaginationItem>
					</PaginationContent>
				</Pagination>
			</div>
			<PreferentialRoundDetail
				round={rounds[currentIndex] as ElectionResult["rounds"][number]}
				candidates={candidates}
			/>
		</>
	);
};
