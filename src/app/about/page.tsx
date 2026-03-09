import { LandingCTA } from "@/components/landing-cta";
import { LandingFeatures } from "@/components/landing-features";
import { LandingFooter } from "@/components/landing-footer";
import { LandingHero } from "@/components/landing-hero";
import { LandingNavbar } from "@/components/landing-navbar";
import { LandingSteps } from "@/components/landing-steps";
import { LandingVotingMethods } from "@/components/landing-voting-methods";
import { LandingWhoItsFor } from "@/components/landing-who-its-for";

export default function LandingPage() {
	return (
		<div className="flex min-h-svh flex-col bg-background">
			<LandingNavbar />
			<main className="flex-1">
				<LandingHero />
				<LandingVotingMethods />
				<LandingFeatures />
				<LandingWhoItsFor />
				<LandingSteps />
				<LandingCTA />
			</main>
			<LandingFooter />
		</div>
	);
}
