import {
	IconAdjustments,
	IconChartBar,
	IconClipboardList,
	IconShieldCheck,
} from "@tabler/icons-react";

import {
	Card,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

export function LandingFeatures() {
	return (
		<section id="features" className="bg-muted/40 px-6 py-16">
			<div className="mx-auto max-w-6xl">
				<div className="mb-10 text-center">
					<h2 className="text-3xl font-bold tracking-tight">Built for trust</h2>
					<p className="mt-2 text-muted-foreground">
						Every feature is designed around fairness and transparency.
					</p>
				</div>
				<div className="grid grid-cols-1 gap-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs sm:grid-cols-2 lg:grid-cols-4 dark:*:data-[slot=card]:bg-card">
					<Card>
						<CardHeader>
							<IconShieldCheck className="size-6 text-primary" />
							<CardTitle className="text-base font-semibold">
								Secure voting
							</CardTitle>
							<CardDescription>
								End-to-end verified ballots with Monash SSO authentication.
							</CardDescription>
						</CardHeader>
						<CardFooter className="text-sm text-muted-foreground">
							Monash accounts only
						</CardFooter>
					</Card>
					<Card>
						<CardHeader>
							<IconChartBar className="size-6 text-primary" />
							<CardTitle className="text-base font-semibold">
								Real-time results
							</CardTitle>
							<CardDescription>
								Watch results update live as votes come in during the election
								window.
							</CardDescription>
						</CardHeader>
						<CardFooter className="text-sm text-muted-foreground">
							Live dashboard
						</CardFooter>
					</Card>
					<Card>
						<CardHeader>
							<IconClipboardList className="size-6 text-primary" />
							<CardTitle className="text-base font-semibold">
								Full audit trail
							</CardTitle>
							<CardDescription>
								Every vote is logged and reviewable post-election for full
								transparency.
							</CardDescription>
						</CardHeader>
						<CardFooter className="text-sm text-muted-foreground">
							Immutable records
						</CardFooter>
					</Card>
					<Card>
						<CardHeader>
							<IconAdjustments className="size-6 text-primary" />
							<CardTitle className="text-base font-semibold">
								Flexible formats
							</CardTitle>
							<CardDescription>
								Preferential, single-vote, or multi-choice — configure the rules
								you need.
							</CardDescription>
						</CardHeader>
						<CardFooter className="text-sm text-muted-foreground">
							Customisable per election
						</CardFooter>
					</Card>
				</div>
			</div>
		</section>
	);
}
