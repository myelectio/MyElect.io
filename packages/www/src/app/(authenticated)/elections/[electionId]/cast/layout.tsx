import type { Election } from "@myelect.io/client";
import { IconArrowBackUp, IconCircleCheckFilled } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { getClub, getElection } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { AnswerProvider } from "./form";

const UserHasVoted = ({
	electionId,
}: {
	election: Pick<Election, "title">;
	electionId: string;
}) => (
	<div className="flex min-h-svh items-center justify-center p-8">
		<Card className="w-full max-w-md">
			<CardHeader className="flex flex-col items-center gap-y-2 text-center">
				<div className="items-center">
					<div className="flex size-12 items-center justify-center rounded-full text-green-600 dark:text-green-400">
						<IconCircleCheckFilled size={48} />
					</div>
				</div>
				<CardTitle className="text-2xl font-semibold tracking-tight">
					Your have voted
				</CardTitle>
				<CardDescription>
					Your ballot has been submitted anonymously.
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

export default async ({
	params,
	children,
}: LayoutProps<"/elections/[electionId]/cast">) => {
	const { electionId } = await params;
	const api = await getServerApi();
	const election = await getElection(api, electionId);
	if (!election) notFound();
	if (election.status === "ENDED") redirect(`/elections/${electionId}/closed`);
	if (election.status === "SCHEDULED") redirect(`/elections/${electionId}`);
	const club = await getClub(api, `${election.clubId}`);
	if (!club) notFound();

	return (
		<div className="grid min-h-svh lg:grid-cols-2 lg:h-svh">
			<div className="flex flex-col gap-4 p-8">
				<div className="flex flex-1 items-center justify-center">
					<div className="w-full max-w-md">
						<div className="flex flex-col gap-6">
							<div className="flex flex-col items-start gap-1 text-start">
								{club.logoURL && (
									<Image
										src={club.logoURL}
										width={512}
										height={512}
										loading="eager"
										alt="Election icon"
										className="h-16 w-auto"
									/>
								)}
								<h1 className="text-3xl font-semibold tracking-tight">
									{election.title}
								</h1>
								<p className="text-sm text-balance text-muted-foreground">
									{club.name}
								</p>
								<p className="mt-4 text-sm text-balance text-muted-foreground">
									{election.description}
								</p>
								<div className="flex w-full flex-wrap justify-start gap-2">
									{election.startedAt && (
										<Badge variant="secondary">
											Opens at{" "}
											{new Date(election.startedAt).toLocaleDateString()}
										</Badge>
									)}
									{election.endedAt && (
										<Badge variant="secondary">
											Closes at{" "}
											{new Date(election.endedAt).toLocaleDateString()}
										</Badge>
									)}
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
			<div className="bg-muted dark:brightness-[0.2] dark:grayscale overflow-y-auto px-8">
				{!election.canCastVote ? (
					<UserHasVoted election={election} electionId={electionId} />
				) : (
					<AnswerProvider>{children}</AnswerProvider>
				)}
			</div>
		</div>
	);
};
