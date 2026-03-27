"use client";

import { IconExclamationCircle } from "@tabler/icons-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ConsoleError() {
	return (
		<main className="flex flex-col gap-8">
			<section className="flex flex-col items-center">
				<IconExclamationCircle className="stroke-red-700 size-24" />
				<h1 className="text-2xl">Oops, something wrong just happened</h1>
				<p>Try again later as we investigate about this.</p>
			</section>
			<section className="flex flex-col items-center">
				<Button nativeButton={false} render={<Link href="/dashboard" />}>
					Back to Dashboard
				</Button>
			</section>
		</main>
	);
}
