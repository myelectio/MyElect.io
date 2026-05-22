import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { APP_NAME } from "@/lib/config";
import LandingFooter from "../about/landing-footer";

export const metadata = {
	title: `Privacy Policy &mdash; ${APP_NAME}`,
};

export default function PrivacyPolicyPage() {
	return (
		<div className="flex min-h-svh flex-col bg-background">
			<header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-sm">
				<div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
					<Link href="/" className="font-semibold">
						{APP_NAME}
					</Link>
					<Button
						variant="outline"
						size="sm"
						nativeButton={false}
						render={<Link href="/login" />}
					>
						Sign in
					</Button>
				</div>
			</header>
			<main className="mx-auto w-full max-w-3xl flex-1 px-6 py-10">
				<div className="mb-8">
					<h1 className="text-3xl font-semibold tracking-tight mb-2">
						Privacy Policy
					</h1>
					<p className="text-sm text-muted-foreground">
						Last updated:{" "}
						{new Date().toLocaleDateString("en-AU", {
							dateStyle: "long",
						})}
					</p>
				</div>

				<Card>
					<CardHeader>
						<CardTitle>1. Introduction</CardTitle>
						<CardDescription>
							This policy explains what information {APP_NAME} collects, how we
							use it, and the choices you have. By using the service you agree
							to the practices described here.
						</CardDescription>
					</CardHeader>
				</Card>

				<Card className="mt-6">
					<CardHeader>
						<CardTitle>2. Information We Collect</CardTitle>
					</CardHeader>
					<CardContent className="space-y-3 text-sm leading-relaxed">
						<p>When you use {APP_NAME} we collect:</p>
						<ul className="list-disc space-y-1 pl-6">
							<li>
								<span className="font-medium">Account information</span> from
								your Monash sign-in: name, student or staff ID, email address,
								faculty, course, and campus.
							</li>
							<li>
								<span className="font-medium">Club membership</span> data: the
								clubs you belong to and your role within each.
							</li>
							<li>
								<span className="font-medium">Election activity</span>: which
								elections you participated in and the voting tokens issued to
								you. Ballots themselves are unlinked from your identity (see
								"Ballot Secrecy" below).
							</li>
							<li>
								<span className="font-medium">Technical data</span>: limited
								logs (timestamps, IP addresses, browser type) needed to operate
								and secure the service.
							</li>
						</ul>
					</CardContent>
				</Card>

				<Card className="mt-6">
					<CardHeader>
						<CardTitle>3. Ballot Secrecy</CardTitle>
					</CardHeader>
					<CardContent className="space-y-3 text-sm leading-relaxed">
						<p>
							Your individual ballot is not linked to your identity in our
							records. After you cast your vote you are issued a private voting
							token that you alone hold. The token is the only way to look up
							the contents of your ballot &mdash; without it, your votes cannot be
							traced back to you by the platform or its administrators.
						</p>
					</CardContent>
				</Card>

				<Card className="mt-6">
					<CardHeader>
						<CardTitle>4. How We Use Your Information</CardTitle>
					</CardHeader>
					<CardContent className="space-y-3 text-sm leading-relaxed">
						<p>We use collected information to:</p>
						<ul className="list-disc space-y-1 pl-6">
							<li>Authenticate you and verify your eligibility to vote.</li>
							<li>
								Show you the elections, clubs, and candidates relevant to your
								memberships.
							</li>
							<li>
								Record participation so that each eligible voter casts only one
								ballot per election.
							</li>
							<li>
								Display aggregate demographic statistics about voter turnout to
								club admins after an election ends. These statistics never
								identify individual voters.
							</li>
							<li>Detect and prevent abuse, fraud, and security issues.</li>
						</ul>
					</CardContent>
				</Card>

				<Card className="mt-6">
					<CardHeader>
						<CardTitle>5. Sharing of Information</CardTitle>
					</CardHeader>
					<CardContent className="space-y-3 text-sm leading-relaxed">
						<p>We do not sell your personal data. We share information only:</p>
						<ul className="list-disc space-y-1 pl-6">
							<li>
								With <span className="font-medium">club administrators</span> of
								clubs you are a member of (limited to membership records and
								aggregate election statistics).
							</li>
							<li>
								With <span className="font-medium">service providers</span> that
								host our infrastructure (e.g. authentication and cloud hosting),
								under appropriate data-protection agreements.
							</li>
							<li>
								When <span className="font-medium">required by law</span> or to
								protect the rights, safety, and security of users and the
								platform.
							</li>
						</ul>
					</CardContent>
				</Card>

				<Card className="mt-6">
					<CardHeader>
						<CardTitle>6. Data Storage & Retention</CardTitle>
					</CardHeader>
					<CardContent className="space-y-3 text-sm leading-relaxed">
						<p>
							Data is stored on cloud infrastructure with industry-standard
							security controls. Account and membership data are retained for as
							long as your account remains active. Anonymised ballot data may be
							retained indefinitely as part of the election audit trail.
						</p>
					</CardContent>
				</Card>

				<Card className="mt-6">
					<CardHeader>
						<CardTitle>7. Your Rights</CardTitle>
					</CardHeader>
					<CardContent className="space-y-3 text-sm leading-relaxed">
						<p>
							You have the right to access, correct, or request deletion of your
							personal data. Because ballots are anonymised, individual ballots
							cannot be retrieved or deleted by us once submitted &mdash; only you can
							verify them using your voting token.
						</p>
						<p>
							To exercise these rights, contact the {APP_NAME} team via your
							club administrator or Monash University student services.
						</p>
					</CardContent>
				</Card>

				<Card className="mt-6">
					<CardHeader>
						<CardTitle>8. Cookies</CardTitle>
					</CardHeader>
					<CardContent className="space-y-3 text-sm leading-relaxed">
						<p>
							{APP_NAME} uses cookies that are strictly necessary to keep you
							signed in and to secure your session. We do not use cookies for
							advertising or third-party tracking.
						</p>
					</CardContent>
				</Card>

				<Card className="mt-6">
					<CardHeader>
						<CardTitle>9. Changes to This Policy</CardTitle>
					</CardHeader>
					<CardContent className="space-y-3 text-sm leading-relaxed">
						<p>
							We may update this policy from time to time. Material changes will
							be highlighted on the sign-in page. Continued use of the service
							after changes are posted constitutes acceptance of the revised
							policy.
						</p>
					</CardContent>
				</Card>

				<Card className="mt-6">
					<CardHeader>
						<CardTitle>10. Contact</CardTitle>
					</CardHeader>
					<CardContent className="space-y-3 text-sm leading-relaxed">
						<p>
							Questions about this policy or about how your data is handled can
							be directed to the {APP_NAME} team via your club administrator or
							through Monash University's student services.
						</p>
					</CardContent>
				</Card>
			</main>
			<LandingFooter />
		</div>
	);
}
