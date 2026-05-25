import { IconArrowBackUp, IconCircleCheckFilled } from "@tabler/icons-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

export const dynamic = "force-dynamic";

export default async ({
	params,
}: {
	params: Promise<{ electionId: string }>;
}) => {
	const { electionId } = await params;

	return (
		<div className="flex min-h-svh items-center justify-center p-8">
			<Card className="w-full max-w-md">
				<CardHeader className="flex flex-col items-center gap-y-2 text-center">
					<div className="items-center">
						<div className="flex size-12 items-center justify-center rounded-full text-green-600 dark:text-green-400">
							<IconCircleCheckFilled size={48} />
						</div>
					</div>
					<CardTitle className="text-2xl ">
						Your vote has been recorded
					</CardTitle>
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
						<IconArrowBackUp /> Return to election
					</Button>
				</CardFooter>
			</Card>
		</div>
	);
};
