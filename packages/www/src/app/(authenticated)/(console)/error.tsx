"use client";

import { IconExclamationCircle } from "@tabler/icons-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function ConsoleError({
	error,
	unstable_retry,
}: {
	error: Error & { digest?: string };
	unstable_retry: () => void;
}) {
	return (
		<main className="flex flex-col gap-8">
			<section className="flex flex-col items-center">
				<IconExclamationCircle className="stroke-red-700 size-24" />
				<h1 className="text-2xl">Oops, something wrong just happened</h1>
				<p>Try again later as we investigate about this.</p>
			</section>
			{process.env.NODE_ENV === "development" && (
				<section>
					<Card>
						<CardContent>{error.message}</CardContent>
					</Card>
				</section>
			)}
			<section className="flex flex-col items-center">
				<Button onClick={unstable_retry}>Try again</Button>
				<Button
					variant="secondary"
					nativeButton={false}
					render={<Link href="/dashboard" />}
				>
					Back to Dashboard
				</Button>
			</section>
		</main>
	);
}
