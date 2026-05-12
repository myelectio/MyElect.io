import { IconArrowRight } from "@tabler/icons-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { APP_NAME } from "@/lib/config";

export function LandingHero() {
	return (
		<section className="flex flex-col items-center justify-center gap-6 px-6 py-24 text-center md:py-32">
			<Badge variant="secondary">
				Now available for Monash clubs & societies
			</Badge>
			<h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
				Run Fair Elections,{" "}
				<span className="text-muted-foreground">Digitally.</span>
			</h1>
			<p className="max-w-xl text-balance text-muted-foreground sm:text-lg">
				{APP_NAME} makes it easy to create, manage, and audit elections for your
				student organisation. Secure, transparent, and Monash-verified.
			</p>
			<div className="flex flex-wrap justify-center gap-3">
				<Button size="lg" nativeButton={false} render={<Link href="/login" />}>
					Start an election
					<IconArrowRight />
				</Button>
				<Button
					size="lg"
					variant="outline"
					nativeButton={false}
					render={<Link href="#how-it-works" />}
				>
					View how it works
				</Button>
			</div>
		</section>
	);
}
