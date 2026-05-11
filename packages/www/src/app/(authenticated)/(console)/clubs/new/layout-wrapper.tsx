import type { ReactNode } from "react";

export default function CreateClubLayoutWrapper({
	children,
}: {
	children: ReactNode;
}) {
	return (
		<div className="flex flex-col gap-y-8">
			<div>
				<h2 className="text-3xl font-semibold tracking-tight mb-2">New Club</h2>
				<p className="text-sm text-muted-foreground">
					Add a new club into this platform.
				</p>
			</div>
			{children}
		</div>
	);
}
