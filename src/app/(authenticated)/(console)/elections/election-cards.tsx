import Link from "next/link";
import { elections } from "@/data/elections";
import ElectionCard from "../../../../components/election-card";

export function ElectionCards() {
	return (
		<div>
			<div className="flex flex-col gap-y-4">
				{elections.map((election) => {
					return (
						<Link key={election.id} href={`/elections/${election.id}`}>
							<ElectionCard election={election}></ElectionCard>
						</Link>
					);
				})}
			</div>
		</div>
	);
}
