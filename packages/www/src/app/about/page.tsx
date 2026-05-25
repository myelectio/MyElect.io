import LandingCTA from "./landing-cta";
import LandingFeatures from "./landing-features";
import LandingFooter from "./landing-footer";
import LandingHero from "./landing-hero";
import LandingNavbar from "./landing-navbar";
import LandingSteps from "./landing-steps";
import LandingVotingMethods from "./landing-voting-methods";
import LandingWhoItsFor from "./landing-who-its-for";

export const dynamic = "force-dynamic";

export default () => (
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
