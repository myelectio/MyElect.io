import { IconLock } from "@tabler/icons-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function ElectionDemographicsAccessDenied({
	backHref,
	backLabel = "Back to election",
	description = "Election demographic statistics are restricted to the club admin.",
}: {
	backHref: string;
	backLabel?: string;
	description?: string;
}) {
	return (
		<Card>
			<CardContent className="flex flex-col items-center gap-4 py-12 text-center">
				<div className="rounded-full bg-muted p-4 text-muted-foreground">
					<IconLock className="size-8" />
				</div>
				<div className="max-w-md space-y-2">
					<h2 className="text-2xl font-semibold tracking-tight">
						Statistics are not available
					</h2>
					<p className="text-sm text-muted-foreground">{description}</p>
				</div>
				<Button
					variant="outline"
					nativeButton={false}
					render={<Link href={backHref} />}
				>
					{backLabel}
				</Button>
			</CardContent>
		</Card>
	);
}
