import Link from "next/link";
import type { elections } from "@/data/elections";
import ElectionCard from "../../../../components/election-card";
import { Button } from "../../../../components/ui/button";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "../../../../components/ui/carousel";

type Election = (typeof elections)[0];

export function ElectionsSection({ elections }: { elections: Election[] }) {
	return (
		<div>
			<div className="flex mb-4">
				<div className="flex-1">
					<h3 className="text-2xl font-semibold tracking-tight mb-2">
						Your Elections
					</h3>
					<p className="text-sm text-muted-foreground">
						See all elections that you are participating in.
					</p>
				</div>
				<Button variant="outline">
					<Link href="/elections">See all elections</Link>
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
			className="w-full -m-1"
		>
			<CarouselContent className="-ml-1">
				{elections.map((election) => {
					if (election.status === "Ongoing" || election.status === "Upcoming")
						return (
							<CarouselItem
								className="basis-2/5 pl-1 min-w-65 grid"
								key={election.id}
							>
								<Link href={`/elections/${election.id}`} className="grid">
									<div className="p-1 grid">
										<ElectionCard election={election}></ElectionCard>
									</div>
								</Link>
							</CarouselItem>
						);

					return null;
				})}
			</CarouselContent>
			<CarouselPrevious className="ms-9 disabled:opacity-0" />
			<CarouselNext className="me-9 disabled:opacity-0" />
		</Carousel>
	);
}
