import Image from "next/image";
import { notFound, redirect } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { getClub, getElection } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { AnswerProvider } from "./form";

const UserHasVoted = () => <h1>You have voted in this election</h1>;

export default async ({
	params,
	children,
}: LayoutProps<"/elections/[electionId]/cast">) => {
	const { electionId } = await params;
	const api = await getServerApi();
	const election = await getElection(api, electionId);
	if (!election) notFound();
	if (election.status === "ENDED") redirect(`/elections/${electionId}/closed`);
	if (election.status === "PENDING") redirect(`/elections/${electionId}`);
	if (!election.canCastVote) return <UserHasVoted />;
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
								<h2 className="text-3xl font-semibold tracking-tight">
									{election.title}
								</h2>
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
				<AnswerProvider>{children}</AnswerProvider>
			</div>
		</div>
	);
};
