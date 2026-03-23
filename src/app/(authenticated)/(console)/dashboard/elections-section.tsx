import Link from "next/link";
import { elections } from "@/data/elections";
import ElectionCard from "../../../../components/election-card";
import { Button } from "../../../../components/ui/button";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "../../../../components/ui/carousel";

export function ElectionsSection() {
	return (
		<>
			<div className="flex mb-4">
				<h3 className="flex-1 text-2xl font-semibold tracking-tight">
					Your Elections
				</h3>
				<Button variant="ghost">
					<Link href="/elections">See all elections</Link>
				</Button>
			</div>
			<ElectionCardCarousel />
		</>
	);
}
function ElectionCardCarousel() {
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
