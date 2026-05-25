import type {
	ElectionCandidateWithId,
	ElectionPositionId,
	ElectionPositionWithId,
} from "@myelect.io/client";
import { IconEdit, IconUsersGroup } from "@tabler/icons-react";
import Link from "next/link";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardAction,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { methodLabels } from "@/data/elections";

type Props = {
	positions: (Pick<
		ElectionPositionWithId,
		"id" | "title" | "method" | "winnersCount"
	> & {
		candidates: ElectionCandidateWithId[];
	})[];
	viewPositionsUrl?: string;
	editPositionUrl?: (positionId: ElectionPositionId) => string;
};

export default ({ positions, viewPositionsUrl, editPositionUrl }: Props) => {
	return (
		<div className="flex flex-col gap-4">
			<div className="flex flex-wrap gap-4">
				<h3 className="text-xl font-semibold tracking-tight flex-1 text-nowrap">
					Positions and Candidates Information
				</h3>
				{viewPositionsUrl && (
					<Button
						variant="outline"
						type="button"
						nativeButton={false}
						render={<Link href={viewPositionsUrl} />}
					>
						<IconUsersGroup />
						Manage positions
					</Button>
				)}
			</div>
			{!positions.length ? (
				<p className="text-sm text-muted-foreground">
					Positions are not available.
				</p>
			) : (
				<div className="grid grid-cols-[repeat(auto-fit,minmax(--spacing(80),1fr))] gap-4">
					{positions.map((position) => (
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
								{editPositionUrl && (
									<CardAction>
										<Button
											variant="ghost"
											size="icon"
											nativeButton={false}
											render={<Link href={editPositionUrl(position.id)} />}
										>
											<IconEdit />
										</Button>
									</CardAction>
								)}
							</CardHeader>
							<CardContent className="flex flex-col gap-2">
								{!position.candidates.length && (
									<p className="text-sm text-muted-foreground">
										Candidates are not available.
									</p>
								)}
								<Accordion>
									{position.candidates.map((candidate) => (
										<AccordionItem key={candidate.userId}>
											<AccordionTrigger>
												{candidate.user.firstName} {candidate.user.lastName}
											</AccordionTrigger>
											<AccordionContent>{candidate.manifesto}</AccordionContent>
										</AccordionItem>
									))}
								</Accordion>
							</CardContent>
						</Card>
					))}
				</div>
			)}
		</div>
	);
};
