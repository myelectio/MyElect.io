import {
	IconListCheck,
	IconSortAscending,
	IconTrophy,
} from "@tabler/icons-react";
import {
	Card,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

const methods = [
	{
		icon: IconTrophy,
		title: "First Past the Post",
		description:
			"The candidate with the most votes wins outright. Simple, fast, and easy for voters to understand.",
		bestFor: "Committee positions",
	},
	{
		icon: IconSortAscending,
		title: "Preferential",
		description:
			"Voters rank candidates in order of preference. If no candidate wins a majority, lower-ranked votes are redistributed until one does.",
		bestFor: "President / single-seat roles",
	},
	{
		icon: IconListCheck,
		title: "Multi-choice",
		description:
			"Voters select multiple candidates up to a set limit. Ideal when filling several seats from a single ballot.",
		bestFor: "Multi-seat committees",
	},
];

export function LandingVotingMethods() {
	return (
		<section id="voting-methods" className="px-6 py-16">
			<div className="mx-auto max-w-6xl">
				<div className="mb-10 text-center">
					<h2 className="text-3xl font-bold tracking-tight">
						Flexible voting methods
					</h2>
					<p className="mt-2 text-muted-foreground">
						Choose the format that fits your election, or mix and match across
						positions.
					</p>
				</div>
				<div className="grid grid-cols-1 gap-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs sm:grid-cols-3 dark:*:data-[slot=card]:bg-card">
					{methods.map(({ icon: Icon, title, description, bestFor }) => (
						<Card key={title}>
							<CardHeader>
								<Icon className="size-6 text-primary" />
								<CardTitle className="text-base font-semibold">
									{title}
								</CardTitle>
								<CardDescription>{description}</CardDescription>
							</CardHeader>
							<CardFooter className="text-sm text-muted-foreground">
								Best for: {bestFor}
							</CardFooter>
						</Card>
					))}
				</div>
			</div>
		</section>
	);
}
