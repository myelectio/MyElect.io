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
							<CardTitle className="text-base">The quick brown fox</CardTitle>
							<CardDescription>jumps over a lazy dog.</CardDescription>
							<CardAction>
								<form>
									<Button size="sm" variant="destructive">
										<IconTrash className="size-4" /> Delete
									</Button>
								</form>
							</CardAction>
						</CardHeader>
						<CardContent>
							The quick brown fox jumps over a lazy dog. 1234567890
						</CardContent>
					</Card>
				))}
		</div>
	</div>
);
