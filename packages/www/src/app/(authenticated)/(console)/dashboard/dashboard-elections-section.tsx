import type { ElectionWithId } from "@myelect.io/client";
import { IconListDetails } from "@tabler/icons-react";
import Link from "next/link";
import ElectionCard from "@/components/election-card";
import { Button } from "@/components/ui/button";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@/components/ui/carousel";

export function DashboardElectionsSection({
	elections,
}: {
	elections: Omit<ElectionWithId, "canCastVote">[];
}) {
	const activeElections = elections.filter(
		(election) => election.status === "ACTIVE",
	);
	return (
		<div>
			<div className="flex flex-col lg:flex-row mb-4 gap-4">
				<div className="flex-1">
					<h2 className="text-2xl font-semibold tracking-tight mb-2">
						Elections
					</h2>
					<p className="text-sm text-muted-foreground">
						{activeElections.length > 0
							? "Active elections you are currently participating in."
							: "You have no active elections."}
					</p>
				</div>
				<div>
					<Button
						variant="outline"
						nativeButton={false}
						render={<Link href="/elections" />}
					>
						<IconListDetails /> View all elections
					</Button>
				</div>
			</div>
			<ElectionCardCarousel elections={activeElections} />
		</div>
	);
}
function ElectionCardCarousel({
	elections,
}: {
	elections: Omit<ElectionWithId, "canCastVote">[];
}) {
	return (
		<Carousel
			opts={{
				align: "start",
			}}
			className="-mx-6"
		>
			<CarouselContent className="ml-4 mr-4">
				{elections.map((election) => (
					<CarouselItem
						className="basis-2/5 pl-0 min-w-96 grid p-2"
						key={election.id}
					>
						<ElectionCard
							election={election}
							href={`/elections/${election.id}`}
						/>
					</CarouselItem>
				))}
			</CarouselContent>
			<CarouselPrevious className="ms-14 disabled:opacity-0" />
			<CarouselNext className="me-14 disabled:opacity-0" />
		</Carousel>
	);
}
