import Link from "next/link";
import { Button } from "@/components/ui/button";
import { APP_NAME } from "@/lib/config";

export function LandingNavbar() {
	return (
		<header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-sm">
			<div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
				<Link href="/" className="font-semibold text-foreground">
					{APP_NAME}
				</Link>
				<nav className="hidden gap-6 text-sm text-muted-foreground sm:flex">
					<Link
						href="#voting-methods"
						className="transition-colors hover:text-foreground"
					>
						Voting methods
					</Link>
					<Link
						href="#features"
						className="transition-colors hover:text-foreground"
					>
						Features
					</Link>
					<Link
						href="#who-its-for"
						className="transition-colors hover:text-foreground"
					>
						Who it's for
					</Link>
					<Link
						href="#how-it-works"
						className="transition-colors hover:text-foreground"
					>
						How it works
					</Link>
				</nav>
				<div className="flex items-center gap-2">
					<Button
						variant="outline"
						size="sm"
						nativeButton={false}
						render={<Link href="/login" />}
					>
						Sign in
					</Button>
					<Button
						size="sm"
						nativeButton={false}
						render={<Link href="/login" />}
					>
						Get started
					</Button>
				</div>
			</div>
		</header>
	);
}
