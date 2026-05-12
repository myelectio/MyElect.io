import { IconCheck } from "@tabler/icons-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

export default async ({
	params,
}: {
	params: Promise<{ electionId: string }>;
}) => {
	const { electionId } = await params;

	return (
		<div className="flex min-h-svh items-center justify-center p-8">
			<Card className="w-full max-w-md text-center">
				<CardHeader className="items-center gap-2">
					<div className="flex size-12 items-center justify-center rounded-full bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400">
						<IconCheck size={28} />
					</div>
					<CardTitle>Your vote has been recorded</CardTitle>
					<CardDescription>
						Thank you for participating. Your ballot has been submitted
						anonymously.
					</CardDescription>
				</CardHeader>
				<CardFooter className="justify-center">
					<Button
						nativeButton={false}
						render={<Link href={`/elections/${electionId}`} />}
					>
						Return to election
					</Button>
				</CardFooter>
			</Card>
		</div>
	);
};
