import type { ElectionPosition, ElectionResult } from "@myelect.io/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Item, ItemContent, ItemMedia, ItemTitle } from "@/components/ui/item";
import { Separator } from "@/components/ui/separator";
import { type API, getCandidates } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import PreferentialRoundList from "./preferential-round-list";

type Props = {
	api?: API;
	result: ElectionResult;
	electionId: string;
	positionId: string;
	position: Pick<ElectionPosition, "title">;
};

export default async ({
	api,
	result,
	electionId,
	positionId,
	position,
}: Props) => {
	if (!api) api = await getServerApi();
	const candidates = await getCandidates(api, electionId, positionId);

	return (
		<Card>
			<CardHeader>
				<CardTitle>{position.title}</CardTitle>
			</CardHeader>
			<CardContent className="flex flex-col gap-2">
				{result.winners.map((winner) => {
					const candidate = candidates.find(
						(candidate) => candidate.userId === winner.candidateId,
					);
					if (!candidate) throw new Error();
					return (
						<Item key={winner.candidateId} variant="muted">
							<ItemMedia>{winner.rank}</ItemMedia>
							<ItemContent>
								<ItemTitle>
									{candidate.user.firstName} {candidate.user.lastName}
								</ItemTitle>
							</ItemContent>
						</Item>
					);
				})}
				<Separator />
				<PreferentialRoundList rounds={result.rounds} candidates={candidates} />
			</CardContent>
		</Card>
	);
};
