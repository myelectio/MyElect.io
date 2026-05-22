import type { ElectionCandidate, ElectionPosition } from "@myelect.io/client";
import { Badge } from "@/components/ui/badge";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Item } from "@/components/ui/item";
import { methodLabels } from "@/data/elections";

type Props = {
	positionsWithCandidates: (ElectionPosition & {
		candidates: ElectionCandidate[];
	})[];
};

export default ({ positionsWithCandidates }: Props) => {
	return (
		<Card>
			<CardHeader>
				<CardTitle>Positions and Candidates Information</CardTitle>
			</CardHeader>
			<CardContent className="grid grid-cols-1 lg:grid-cols-3 gap-4">
				{!positionsWithCandidates.length && (
					<p className="text-sm text-muted-foreground">
						Positions are not available.
					</p>
				)}
				{positionsWithCandidates.map((position) => (
					<Card key={position.id}>
						<CardHeader>
							<CardTitle>{position.title}</CardTitle>
							<CardDescription className="flex flex-col gap-4">
								<div className="flex gap-1">
									<Badge variant="secondary">
										{methodLabels[position.method]}
									</Badge>
									<Badge variant="secondary">
										{position.winnersCount} winner
										{position.winnersCount === 1 ? "" : "s"}{" "}
									</Badge>
								</div>
							</CardDescription>
						</CardHeader>
						<CardContent className="flex flex-col gap-2">
							{!position.candidates.length && (
								<p className="text-sm text-muted-foreground">
									Candidates are not available.
								</p>
							)}
							{position.candidates.map((candidate) => (
								<Item variant="outline" key={candidate.user.id}>
									{candidate.user.firstName} {candidate.user.lastName}
								</Item>
							))}
						</CardContent>
					</Card>
				))}
			</CardContent>
		</Card>
	);
};
