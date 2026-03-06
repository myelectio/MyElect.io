import { LandingCTA } from "@/components/landing-cta";
import { LandingFeatures } from "@/components/landing-features";
import { LandingFooter } from "@/components/landing-footer";
import { LandingHero } from "@/components/landing-hero";
import { LandingNavbar } from "@/components/landing-navbar";
import { LandingSteps } from "@/components/landing-steps";

export default function LandingPage() {
	return (
		<div className="flex min-h-svh flex-col bg-background">
			<LandingNavbar />
			<main className="flex-1">
				<LandingHero />
				<LandingFeatures />
				<LandingSteps />
				<LandingCTA />
			</main>
			<LandingFooter />
		</div>
	);
}
