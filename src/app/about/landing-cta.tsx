import { IconArrowRight } from "@tabler/icons-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { APP_NAME } from "@/lib/config";

export function LandingCTA() {
	return (
		<section className="bg-muted/40 px-6 py-24">
			<div className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
				<h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
					Ready to modernise your elections?
				</h2>
				<p className="text-balance text-muted-foreground sm:text-lg">
					Join Monash student organisations already running elections on
					{APP_NAME}.
				</p>
				<Button size="lg" nativeButton={false} render={<Link href="/login" />}>
					Get started for free
					<IconArrowRight />
				</Button>
			</div>
		</section>
	);
}
