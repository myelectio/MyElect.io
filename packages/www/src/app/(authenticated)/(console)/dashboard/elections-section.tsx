import type { Election } from "@myelect.io/client";
import { IconFileCheck } from "@tabler/icons-react";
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
import { getElectionStatus } from "@/lib/elections";

export function ElectionsSection({ elections }: { elections: Election[] }) {
	return (
		<div>
			<div className="flex mb-4">
				<div className="flex-1">
					<h3 className="text-2xl font-semibold tracking-tight mb-2">
						Elections
					</h3>
					<p className="text-sm text-muted-foreground">
						All active elections that you are participating in.
					</p>
				</div>
				<Button
					variant="outline"
					nativeButton={false}
					render={<Link href="/elections" />}
				>
					<IconFileCheck /> See all elections
				</Button>
			</div>
			<ElectionCardCarousel elections={elections} />
		</div>
	);
}
function ElectionCardCarousel({ elections }: { elections: Election[] }) {
	return (
		<Carousel
			opts={{
				align: "start",
			}}
			className="-mx-6"
		>
			<CarouselContent className="ml-4 mr-4">
				{elections.map(
					(election) =>
						getElectionStatus(election) === "ACTIVE" && (
							<CarouselItem
								className="basis-2/5 pl-0 min-w-65 grid"
								key={election.id}
							>
								<Link href={`/elections/${election.id}`} className="p-2 grid">
									<ElectionCard election={election} />
								</Link>
							</CarouselItem>
						),
				)}
			</CarouselContent>
			<CarouselPrevious className="ms-14 disabled:opacity-0" />
			<CarouselNext className="me-14 disabled:opacity-0" />
		</Carousel>
	);
}
