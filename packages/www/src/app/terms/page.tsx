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
	title: `Terms of Service &mdash; ${APP_NAME}`,
};

export default function TermsOfServicePage() {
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
						Terms of Service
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
						<CardTitle>1. Acceptance of Terms</CardTitle>
						<CardDescription>
							By accessing or using {APP_NAME}, you agree to be bound by these
							Terms of Service. If you do not agree, do not use the service.
						</CardDescription>
					</CardHeader>
					<CardContent className="space-y-4 text-sm leading-relaxed">
						<p>
							These terms apply to all visitors, users, and others who access
							the service. By creating an account or using {APP_NAME}, you
							represent that you are a current Monash University student or
							staff member with a valid{" "}
							<span className="font-medium">@monash.edu</span> or{" "}
							<span className="font-medium">@student.monash.edu</span> email
							address.
						</p>
					</CardContent>
				</Card>

				<Card className="mt-6">
					<CardHeader>
						<CardTitle>2. Eligibility & Accounts</CardTitle>
					</CardHeader>
					<CardContent className="space-y-3 text-sm leading-relaxed">
						<p>
							You must use your Monash-issued email address to sign in. You are
							responsible for safeguarding your account credentials and for any
							activity that occurs under your account.
						</p>
						<p>
							You agree to provide accurate, current, and complete information
							as part of the registration and voting process.
						</p>
					</CardContent>
				</Card>

				<Card className="mt-6">
					<CardHeader>
						<CardTitle>3. Acceptable Use</CardTitle>
					</CardHeader>
					<CardContent className="space-y-3 text-sm leading-relaxed">
						<p>You agree not to:</p>
						<ul className="list-disc space-y-1 pl-6">
							<li>
								Attempt to access another user's account, ballot, or voting
								token.
							</li>
							<li>
								Manipulate, falsify, or interfere with any election, vote count,
								or candidate information.
							</li>
							<li>
								Use automated tools, scripts, or bots to interact with the
								service.
							</li>
							<li>
								Upload or transmit malicious software, attempt to disrupt the
								service, or probe for vulnerabilities outside of an authorised
								security testing engagement.
							</li>
							<li>
								Use the service for any unlawful purpose or in violation of
								Monash University policies.
							</li>
						</ul>
					</CardContent>
				</Card>

				<Card className="mt-6">
					<CardHeader>
						<CardTitle>4. Voting Integrity</CardTitle>
					</CardHeader>
					<CardContent className="space-y-3 text-sm leading-relaxed">
						<p>
							Each eligible voter may submit one ballot per election. Once a
							ballot has been submitted it cannot be modified. {APP_NAME} issues
							a voting token after ballot submission that allows you to verify
							your vote was recorded. Keep this token confidential &mdash; anyone in
							possession of it can verify your ballot.
						</p>
					</CardContent>
				</Card>

				<Card className="mt-6">
					<CardHeader>
						<CardTitle>5. Intellectual Property</CardTitle>
					</CardHeader>
					<CardContent className="space-y-3 text-sm leading-relaxed">
						<p>
							The {APP_NAME} platform, including its name, branding, design, and
							codebase, is the property of its authors. You may not copy,
							modify, distribute, or create derivative works from the platform
							without prior written permission.
						</p>
					</CardContent>
				</Card>

				<Card className="mt-6">
					<CardHeader>
						<CardTitle>6. Disclaimer & Limitation of Liability</CardTitle>
					</CardHeader>
					<CardContent className="space-y-3 text-sm leading-relaxed">
						<p>
							The service is provided "as is" without warranties of any kind,
							express or implied. {APP_NAME} is a student-built platform; while
							we take reasonable measures to ensure reliability and ballot
							secrecy, we make no guarantee that the service will be
							uninterrupted or error-free.
						</p>
						<p>
							To the maximum extent permitted by law, {APP_NAME} and its authors
							are not liable for any indirect, incidental, or consequential
							damages arising out of your use of the service.
						</p>
					</CardContent>
				</Card>

				<Card className="mt-6">
					<CardHeader>
						<CardTitle>7. Termination</CardTitle>
					</CardHeader>
					<CardContent className="space-y-3 text-sm leading-relaxed">
						<p>
							We may suspend or terminate your access to {APP_NAME} at any time,
							with or without notice, for conduct that we believe violates these
							terms or is harmful to other users, the service, or third parties.
						</p>
					</CardContent>
				</Card>

				<Card className="mt-6">
					<CardHeader>
						<CardTitle>8. Changes to These Terms</CardTitle>
					</CardHeader>
					<CardContent className="space-y-3 text-sm leading-relaxed">
						<p>
							We may update these terms from time to time. Continued use of the
							service after changes are posted constitutes acceptance of the
							revised terms.
						</p>
					</CardContent>
				</Card>

				<Card className="mt-6">
					<CardHeader>
						<CardTitle>9. Contact</CardTitle>
					</CardHeader>
					<CardContent className="space-y-3 text-sm leading-relaxed">
						<p>
							Questions about these terms can be directed to the {APP_NAME} team
							via your club administrator or through Monash University's student
							services.
						</p>
					</CardContent>
				</Card>
			</main>
			<LandingFooter />
		</div>
	);
}
