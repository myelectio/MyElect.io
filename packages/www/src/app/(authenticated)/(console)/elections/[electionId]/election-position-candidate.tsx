import type {
	ElectionCandidateWithId,
	ElectionPositionWithId,
} from "@myelect.io/client";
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
	positionsWithCandidates: (Pick<
		ElectionPositionWithId,
		"id" | "title" | "method" | "winnersCount"
	> & {
		candidates: ElectionCandidateWithId[];
	})[];
};

export default ({ positionsWithCandidates }: Props) => {
	return (
		<div className="flex flex-col gap-4">
			<h3 className="text-xl font-semibold tracking-tight">
				Positions and Candidates Information
			</h3>
			<div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
				{!positionsWithCandidates.length && (
					<p className="text-sm text-muted-foreground">
						Positions are not available.
					</p>
				)}
				{positionsWithCandidates.map((position) => (
					<Card key={position.id}>
						<CardHeader>
							<CardTitle className="font-semibold tracking-tight">
								{position.title}
							</CardTitle>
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
								<Item variant="muted" key={candidate.userId} size="xs">
									{candidate.user.firstName} {candidate.user.lastName}
								</Item>
							))}
						</CardContent>
					</Card>
				))}
			</div>
		</div>
	);
};
