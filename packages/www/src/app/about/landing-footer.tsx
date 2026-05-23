import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { APP_NAME } from "@/lib/config";

export default () => (
	<footer className="border-t bg-background">
		<div className="mx-auto max-w-6xl px-6 py-8">
			<div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
				<p className="text-sm font-medium">{APP_NAME}</p>
				<nav className="flex gap-4 text-sm text-muted-foreground">
					<Link
						href="/dashboard"
						className="transition-colors hover:text-foreground"
					>
						Dashboard
					</Link>
					<Link
						href="/privacy"
						className="transition-colors hover:text-foreground"
					>
						Terms of service
					</Link>
					<Link
						href="/privacy"
						className="transition-colors hover:text-foreground"
					>
						Privacy policy
					</Link>
				</nav>
			</div>
			<Separator className="my-4" />
			<p className="text-xs text-muted-foreground">
				© {new Date().getFullYear()} {APP_NAME}. Built for Monash University
				clubs & societies.
			</p>
		</div>
	</footer>
);
