import { Badge } from "@/components/ui/badge";
import {
	Card,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

const steps = [
	{
		step: "01",
		title: "Create your election",
		description:
			"Set your candidates, define the voting window, and choose your election format.",
	},
	{
		step: "02",
		title: "Invite voters",
		description:
			"Voters authenticate with their Monash Google account — no extra sign-up required.",
	},
	{
		step: "03",
		title: "View results",
		description:
			"Ballots are tallied automatically and results are available instantly when the election closes.",
	},
];

export function LandingSteps() {
	return (
		<section id="how-it-works" className="px-6 py-16">
			<div className="mx-auto max-w-6xl">
				<div className="mb-10 text-center">
					<h2 className="text-3xl font-bold tracking-tight">How it works</h2>
					<p className="mt-2 text-muted-foreground">
						Up and running in three steps.
					</p>
				</div>
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
					{steps.map(({ step, title, description }) => (
						<Card key={step}>
							<CardHeader>
								<Badge variant="secondary" className="w-fit font-mono">
									{step}
								</Badge>
								<CardTitle className="text-base font-semibold">{title}</CardTitle>
								<CardDescription>{description}</CardDescription>
							</CardHeader>
						</Card>
					))}
				</div>
			</div>
		</section>
	);
}
