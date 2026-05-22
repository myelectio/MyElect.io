import { IconTrash } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardAction,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default () => (
	<div className="flex flex-col gap-y-8">
		{/* Heading */}
		<div className="flex items-center justify-between">
			<div>
				<h1 className="text-3xl font-semibold tracking-tight mb-2">
					Notifications
				</h1>
				<p className="text-sm text-muted-foreground">
					View all notifications available for you.
				</p>
			</div>
		</div>

		<div className="flex flex-col gap-y-4">
			{Array.from({ length: 10 })
				.map((_, i) => i)
				.map((i) => (
					<Card key={i}>
						<CardHeader>
							<CardTitle>
								<Skeleton className="w-40 h-lh" />
							</CardTitle>
							<CardDescription>
								<Skeleton className="w-60 h-lh" />
							</CardDescription>
							<CardAction>
								<Button size="sm" variant="destructive" disabled>
									<IconTrash className="size-4" /> Delete
								</Button>
							</CardAction>
						</CardHeader>
						<CardContent>
							<Skeleton className="w-100 h-lh" />
						</CardContent>
					</Card>
				))}
		</div>
	</div>
);
